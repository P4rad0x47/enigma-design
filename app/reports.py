"""Заявки жителей об отключениях, с доступом по владельцу."""

import hmac

from flask import Blueprint, abort, current_app, redirect, render_template, request, url_for

from citykit import current_user, get_db, has_role, log, login_required

REPORT_SCHEMA = """
CREATE TABLE IF NOT EXISTS outage_reports (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    owner_sub TEXT NOT NULL,
    quarter TEXT NOT NULL REFERENCES quarters (code),
    category TEXT NOT NULL CHECK (category IN ('outage', 'unstable')),
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS outage_reports_owner ON outage_reports (owner_sub, id);
"""
CATEGORIES = {"outage": "Нет электричества", "unstable": "Перебои с электричеством"}
reports = Blueprint("reports", __name__)


def audit(event: str, outcome: str, operation: str, report_id: int | None = None) -> None:
    sub = current_user().get("sub")
    key = current_app.secret_key
    key = key.encode() if isinstance(key, str) else key
    actor = "resident:" + hmac.digest(key, f"grid-audit:{sub}".encode(), "sha256").hex() if sub else "unknown"
    details = {"operation": operation}
    if report_id is not None:
        details["report_id"] = report_id
    log(
        "INFO" if outcome == "success" else "WARN",
        event,
        outcome,
        "операция с заявкой об отключении",
        actor=actor,
        src_ip="redacted",
        details=details,
    )


def require_resident(operation: str) -> str:
    sub = current_user().get("sub")
    if not has_role("житель") or not sub:
        audit("access.denied", "failure", operation)
        abort(403)
    return sub


def report_fields() -> tuple[str, str]:
    allowed = {"quarter", "category", "csrf_token"}
    if set(request.form) != allowed or any(len(request.form.getlist(field)) != 1 for field in allowed):
        abort(400)
    quarter = request.form["quarter"]
    category = request.form["category"]
    if quarter not in current_app.config["GRID_QUARTERS"]:
        abort(404)
    if category not in CATEGORIES:
        abort(400)
    return quarter, category


@reports.route("/reports", methods=("GET", "POST"))
@login_required
def collection():
    operation = "create" if request.method == "POST" else "list"
    owner = require_resident(operation)
    if request.method == "POST":
        quarter, category = report_fields()
        db = get_db()
        cursor = db.execute(
            "INSERT INTO outage_reports (owner_sub, quarter, category) VALUES (?, ?, ?)",
            (owner, quarter, category),
        )
        db.commit()
        audit("data.change", "success", operation, cursor.lastrowid)
        return redirect(url_for("reports.item", report_id=cursor.lastrowid), code=303)
    rows = get_db().execute(
        "SELECT id, quarter, category, updated_at FROM outage_reports "
        "WHERE owner_sub = ? ORDER BY id DESC LIMIT 100",
        (owner,),
    ).fetchall()
    audit("data.read", "success", operation)
    return render_template("reports.html", rows=rows, categories=CATEGORIES)


@reports.route("/reports/<int:report_id>", methods=("GET", "POST"))
@login_required
def item(report_id: int):
    operation = "update" if request.method == "POST" else "read"
    owner = require_resident(operation)
    db = get_db()
    # SQLite INTEGER is signed and limited to 64 bits.
    row = None
    if 0 < report_id <= 2**63 - 1:
        row = db.execute(
            "SELECT id, quarter, category, updated_at FROM outage_reports WHERE id = ? AND owner_sub = ?",
            (report_id, owner),
        ).fetchone()
    if row is None:
        audit("access.denied", "failure", operation)
        abort(404)
    if request.method == "POST":
        quarter, category = report_fields()
        db.execute(
            "UPDATE outage_reports SET quarter = ?, category = ?, updated_at = CURRENT_TIMESTAMP "
            "WHERE id = ? AND owner_sub = ?",
            (quarter, category, report_id, owner),
        )
        db.commit()
        audit("data.change", "success", operation, report_id)
        return redirect(url_for("reports.item", report_id=report_id), code=303)
    audit("data.read", "success", operation, report_id)
    return render_template("report.html", report=row, categories=CATEGORIES)
