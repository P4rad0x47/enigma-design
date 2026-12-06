from citykit import get_db, make_event, topic_for
from conftest import csrf, login_as


def test_reading_emits_event_after_save(tmp_path, bus):
    from app import create_app

    app = create_app({
        "TESTING": True, "SECRET_KEY": "test", "DATABASE": str(tmp_path / "grid.sqlite"),
        "BUS": bus, "METER_TOKEN": "test-reading",
    })
    client = app.test_client()
    event_type = "city.grid.meter.reading_received.v1"
    seen = []

    def read_saved_value(_topic, event):
        with app.app_context():
            row = get_db().execute("SELECT value FROM readings WHERE id = ?", (event["data"]["reading_id"],)).fetchone()
            seen.append((event["subject"], row["value"]))

    bus.subscribe(topic_for(event_type), read_saved_value)
    headers = {"X-Meter-Token": "test-reading"}
    assert client.post("/api/v1/readings", json={"meter_id": "m-north-1", "value": 10}, headers=headers).status_code == 200
    assert client.post("/api/v1/readings", json={"meter_id": "m-north-1", "value": 9}, headers=headers).status_code == 422
    assert seen == [("meter/m-north-1", 10)]


def test_dispatcher_emits_disconnect(app, client, bus):
    event_type = "city.grid.quarter.disconnected.v1"
    login_as(client, "dispatcher", "диспетчер")
    result = client.post("/quarters/north/power", data={"csrf_token": csrf(client), "action": "off", "reason": "плановая проверка"})
    assert result.status_code == 302
    event, = [event for topic, event in bus.published if topic == topic_for(event_type)]
    with app.app_context():
        row = get_db().execute("SELECT quarter, action FROM commands WHERE id = ?", (event["data"]["command_id"],)).fetchone()
        assert tuple(row) == ("north", "off")


def test_soc_incident_is_handled_once(app, bus):
    event_type = "city.soc.incident.opened.v1"
    event = make_event("soc", "web", event_type, "alert/7", {"alert_id": 7, "district": "grid", "rule": "grid_alarm"})
    bus.publish(topic_for(event_type), event)
    bus.publish(topic_for(event_type), event)
    with app.app_context():
        assert [tuple(row) for row in get_db().execute("SELECT event_id, alert_id FROM soc_incidents")] == [(event["id"], 7)]
    assert sum(rec.get("event") == "foreign.event.handled" for topic, rec in bus.published if topic == "city.logs.grid") == 1
