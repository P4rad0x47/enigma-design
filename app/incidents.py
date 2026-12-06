"""Регистрация тревог Энергосети, поступивших из городского SOC."""

from citykit import get_db, log, topic_for, valid_event

INCIDENT_TYPE = "city.soc.incident.opened.v1"
INCIDENT_SCHEMA = """
CREATE TABLE IF NOT EXISTS soc_incidents (
    event_id TEXT PRIMARY KEY,
    alert_id INTEGER NOT NULL,
    received_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
"""


def subscribe_to_incidents(app):
    def register_incident(_topic, event):
        if not valid_event(event) or event["type"] != INCIDENT_TYPE or event["source"] != "/soc/web":
            return
        event_id, data = event["id"], event["data"]
        alert_id = data.get("alert_id")
        if data.get("district") != "grid" or data.get("rule") != "grid_alarm":
            return
        if not isinstance(event_id, str) or not 0 < len(event_id) <= 64 or type(alert_id) is not int or alert_id <= 0:
            return
        with app.app_context():
            try:
                db = get_db()
                inserted = db.execute(
                    "INSERT INTO soc_incidents (event_id, alert_id) VALUES (?, ?) ON CONFLICT (event_id) DO NOTHING",
                    (event_id, alert_id),
                ).rowcount
                db.commit()
            except Exception:
                log("ERROR", "foreign.event.failed", "failure", INCIDENT_TYPE, details={"event_id": event_id})
                raise
            if inserted:
                log(
                    "INFO", "foreign.event.handled", "success", INCIDENT_TYPE,
                    details={"from": "soc", "event_id": event_id, "alert_id": alert_id},
                )

    app.extensions["city"]["bus"].subscribe(topic_for(INCIDENT_TYPE), register_incident)
