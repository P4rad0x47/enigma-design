"""Проверки безопасности Энергосети. Запуск: pytest"""

import pytest
from conftest import csrf, login_as

TOKEN = "meter-secret"


@pytest.fixture
def app(tmp_path, bus):
    from app import create_app

    return create_app(
        {
            "TESTING": True,
            "SECRET_KEY": "test",
            "DATABASE": str(tmp_path / "t.sqlite"),
            "BUS": bus,
            "METER_TOKEN": TOKEN,
        }
    )


def send(client, value, meter="m-north-1", token=TOKEN):
    return client.post("/api/v1/readings", json={"meter_id": meter, "value": value}, headers={"X-Meter-Token": token})


def test_reading_needs_token(client):
    assert send(client, 10, token="wrong").status_code == 403
    assert send(client, 10, token="").status_code == 403
    assert client.get("/api/v1/meters").status_code == 403


def test_good_readings_accepted(client):
    assert send(client, 10).status_code == 200
    assert send(client, 25).status_code == 200
    assert client.get("/api/v1/meters", headers={"X-Meter-Token": TOKEN}).get_json()["m-north-1"] == 25


def test_fake_readings_rejected_with_alarm(client, bus):
    send(client, 100)
    assert send(client, 50).status_code == 422  # показание уменьшилось
    assert send(client, 100_000).status_code == 422  # скачок
    assert send(client, 5, meter="m-fake").status_code == 400
    assert send(client, "200").status_code == 400
    alarms = [p for s, p in bus.published if s == "city.events.grid.alarm.raised.v1"]
    assert len(alarms) == 4


def test_power_off_only_for_dispatcher(client, bus):
    login_as(client, "ivanov", "житель")
    token = csrf(client, "/")
    resp = client.post("/quarters/north/power", data={"action": "off", "reason": "проверка", "csrf_token": token})
    assert resp.status_code == 403
    login_as(client, "dispatcher", "диспетчер")
    token = csrf(client, "/")
    client.post("/quarters/north/power", data={"action": "off", "reason": "плановый ремонт", "csrf_token": token})
    assert "ОТКЛЮЧЕНО" in client.get("/").get_data(as_text=True)
    assert any(s == "city.events.grid.outage.planned.v1" for s, _ in bus.published)
    warn = [
        p for s, p in bus.published if s == "city.logs.grid" and p["level"] == "WARN" and p["event"] == "data.change"
    ]
    assert warn and warn[0]["actor"] == "user:dispatcher"


def test_power_command_needs_csrf_and_reason(client):
    login_as(client, "dispatcher", "диспетчер")
    assert client.post("/quarters/north/power", data={"action": "off", "reason": "ремонт"}).status_code == 400
    token = csrf(client, "/")
    client.post("/quarters/north/power", data={"action": "off", "reason": "", "csrf_token": token})
    assert "ОТКЛЮЧЕНО" not in client.get("/").get_data(as_text=True)


def test_reason_is_escaped_in_journal(client):
    login_as(client, "dispatcher", "диспетчер")
    token = csrf(client, "/")
    client.post("/quarters/north/power", data={"action": "off", "reason": "<script>x()</script>", "csrf_token": token})
    assert "<script>x()</script>" not in client.get("/journal").get_data(as_text=True)
