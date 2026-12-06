"""Район «Энергосеть»: показания счётчиков, пульт диспетчера, отключение кварталов.

Места, важные для безопасности, помечены комментарием «ИБ:».
"""

import hmac
import os

from flask import abort, flash, redirect, render_template, request, url_for

from citykit import create_city_app, get_db, log, login_required, publish_event, role_required
from citykit.web import csrf
from .incidents import INCIDENT_SCHEMA, subscribe_to_incidents
from .reports import REPORT_SCHEMA, reports

QUARTERS = {"north": "Северный", "south": "Южный", "center": "Центральный", "river": "Заречный"}
MAX_STEP = 500  # больше этого за одно показание — подозрительно (кВт·ч)

SCHEMA = """
CREATE TABLE IF NOT EXISTS quarters (
    code    TEXT PRIMARY KEY,
    name    TEXT NOT NULL,
    powered INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS meters (
    id         TEXT PRIMARY KEY,
    quarter    TEXT NOT NULL REFERENCES quarters (code),
    last_value INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT
);
CREATE TABLE IF NOT EXISTS readings (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    meter_id TEXT NOT NULL REFERENCES meters (id),
    value    INTEGER NOT NULL,
    ts       TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS commands (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    quarter    TEXT NOT NULL,
    action     TEXT NOT NULL,
    reason     TEXT NOT NULL,
    actor      TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
""" + "".join(
    f"INSERT OR IGNORE INTO quarters (code, name) VALUES ('{c}', '{n}');"
    f"INSERT OR IGNORE INTO meters (id, quarter) VALUES ('m-{c}-1', '{c}'), ('m-{c}-2', '{c}');"
    for c, n in QUARTERS.items()
)

NAV = [("/", "Пульт диспетчера"), ("/reports", "Заявки об отключениях"), ("/journal", "Журнал команд")]


def create_app(test_config: dict | None = None):
    app = create_city_app(__name__, "grid", "Энергосеть", NAV, SCHEMA + REPORT_SCHEMA + INCIDENT_SCHEMA, test_config)
    app.config["GRID_QUARTERS"] = QUARTERS
    app.register_blueprint(reports)
    subscribe_to_incidents(app)
    meter_token = (test_config or {}).get("METER_TOKEN") or os.environ.get("METER_TOKEN", "")

    def alarm(reason: str, meter_id: str, details: dict) -> None:
        log(
            "WARN",
            "event.rejected",
            "failure",
            f"показание отклонено: {reason}",
            actor=f"meter:{meter_id}",
            details={"meter": meter_id, **details},
        )
        publish_event("city.grid.alarm.raised.v1", f"meter/{meter_id}", {"meter": meter_id, "reason": reason})

    def check_meter_token() -> None:
        # ИБ: счётчик подтверждает себя секретным токеном. Сравнение — за постоянное время.
        token = request.headers.get("X-Meter-Token", "")
        if not meter_token or not hmac.compare_digest(token, meter_token):
            log("WARN", "access.denied", "failure", "запрос к API счётчиков без верного токена")
            abort(403)

    @app.route("/api/v1/meters")
    def meters_state():
        check_meter_token()
        rows = get_db().execute("SELECT id, last_value FROM meters").fetchall()
        return {r["id"]: r["last_value"] for r in rows}

    @app.route("/api/v1/readings", methods=("POST",))
    @csrf.exempt  # API для счётчиков: защищено токеном, а не CSRF (это не форма в браузере)
    def reading():
        check_meter_token()
        data = request.get_json(silent=True)
        if not isinstance(data, dict):
            data = {}
        meter_id, value = str(data.get("meter_id", ""))[:40], data.get("value")
        db = get_db()
        db.execute("BEGIN IMMEDIATE")
        meter = db.execute("SELECT * FROM meters WHERE id = ?", (meter_id,)).fetchone()
        if meter is None or not isinstance(value, int) or isinstance(value, bool):
            db.rollback()
            alarm("неизвестный счётчик или неверный формат", meter_id if meter else "unknown", {})
            return {"status": "rejected"}, 400
        # ИБ: показания счётчика не уменьшаются и не прыгают — иначе это подделка или сбой.
        if value < meter["last_value"] or value - meter["last_value"] > MAX_STEP:
            db.rollback()
            alarm("недостоверное значение", meter_id, {"last": meter["last_value"], "got": value})
            return {"status": "rejected"}, 422
        db.execute("UPDATE meters SET last_value = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", (value, meter_id))
        reading_id = db.execute("INSERT INTO readings (meter_id, value) VALUES (?, ?)", (meter_id, value)).lastrowid
        db.commit()
        publish_event(
            "city.grid.meter.reading_received.v1",
            f"meter/{meter_id}",
            {"reading_id": reading_id, "meter": meter_id, "quarter": meter["quarter"], "value": value},
        )
        return {"status": "ok"}

    @app.route("/")
    @login_required
    def index():
        db = get_db()
        quarters = db.execute(
            "SELECT q.*, COALESCE(SUM(m.last_value), 0) AS total, MAX(m.updated_at) AS updated "
            "FROM quarters q LEFT JOIN meters m ON m.quarter = q.code GROUP BY q.code ORDER BY q.name"
        ).fetchall()
        return render_template("index.html", quarters=quarters)

    @app.route("/quarters/<code>/power", methods=("POST",))
    @role_required("диспетчер")
    def power(code: str):
        if code not in QUARTERS:
            abort(404)
        action = request.form.get("action", "")
        reason = request.form.get("reason", "").strip()
        if action not in ("on", "off"):
            abort(400)
        if len(reason) < 5:
            flash("Укажите причину (не короче 5 символов) — команда попадёт в журнал.")
            return redirect(url_for("index"))
        from citykit import current_user

        db = get_db()
        db.execute("UPDATE quarters SET powered = ? WHERE code = ?", (1 if action == "on" else 0, code))
        command_id = db.execute(
            "INSERT INTO commands (quarter, action, reason, actor) VALUES (?, ?, ?, ?)",
            (code, action, reason[:300], current_user()["username"]),
        ).lastrowid
        db.commit()
        # ИБ: опасная команда — уровень WARN, чтобы SOC её видел.
        log(
            "WARN",
            "data.change",
            "success",
            f"квартал {QUARTERS[code]}: {'включён' if action == 'on' else 'отключён'}",
            details={"quarter": code, "action": action},
        )
        if action == "off":
            publish_event(
                "city.grid.quarter.disconnected.v1",
                f"quarter/{code}",
                {"command_id": command_id, "quarter": code},
            )
            publish_event("city.grid.outage.planned.v1", f"quarter/{code}", {"quarter": code, "name": QUARTERS[code]})
        return redirect(url_for("index"))

    @app.route("/journal")
    @role_required("диспетчер")
    def journal():
        rows = get_db().execute("SELECT * FROM commands ORDER BY id DESC LIMIT 100").fetchall()
        return render_template("journal.html", rows=rows, quarters=QUARTERS)

    return app
