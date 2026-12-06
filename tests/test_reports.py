import pytest

from conftest import csrf, login_as


def submit(client, url="/reports", **fields):
    return client.post(
        url,
        data={"csrf_token": csrf(client), "quarter": "north", "category": "outage", **fields},
    )


def create_report(client, username="ivanov"):
    login_as(client, username, "житель")
    response = submit(client)
    assert response.status_code == 303
    return response.headers["Location"]


def test_resident_creates_report_and_audit_omits_personal_data(client, bus):
    url = create_report(client)
    response = client.get(url)
    assert response.status_code == 200
    assert "Нет электричества" in response.get_data(as_text=True)
    entries = [entry for topic, entry in bus.published if topic == "city.logs.grid"]
    record = next(entry for entry in entries if entry.get("details", {}).get("operation") == "create")
    assert record["outcome"] == "success"
    assert record["actor"].startswith("resident:")
    assert "ivanov" not in str(record)
    assert record["src_ip"] == "redacted"
    assert set(record["details"]) == {"operation", "report_id"}


def test_create_requires_resident_role(client):
    login_as(client, "dispatcher", "диспетчер")
    assert submit(client).status_code == 403


def test_create_rejects_unknown_quarter(client):
    login_as(client, "ivanov", "житель")
    assert submit(client, quarter="unknown").status_code == 404


def test_create_rejects_unlisted_fields_and_requires_csrf(client):
    login_as(client, "ivanov", "житель")
    assert submit(client, owner_sub="sub-petrova").status_code == 400
    assert client.post("/reports", data={"quarter": "north", "category": "outage"}).status_code == 400


def test_resident_sees_their_report_in_list_and_detail(client):
    own_url = create_report(client, "ivanov")
    other_url = create_report(client, "petrova")
    login_as(client, "new-username", "житель", sub="sub-ivanov")
    response = client.get("/reports")
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert own_url in page
    assert other_url not in page
    assert client.get(own_url).status_code == 200


@pytest.mark.parametrize("method", ["GET", "POST"])
def test_report_from_another_resident_looks_missing(client, method):
    url = create_report(client)
    login_as(client, "petrova", "житель")
    if method == "GET":
        actual = client.get(url)
        missing = client.get("/reports/99999")
    else:
        actual = submit(client, url, category="unstable")
        missing = submit(client, "/reports/99999", category="unstable")
    assert actual.status_code == missing.status_code == 404
    assert actual.get_data() == missing.get_data()
    login_as(client, "ivanov", "житель")
    assert 'value="outage" selected' in client.get(url).get_data(as_text=True)


def test_nonresident_cannot_read_or_edit_existing_report(client):
    url = create_report(client)
    login_as(client, "dispatcher", "диспетчер")
    assert client.get("/reports").status_code == 403
    assert client.get(url).status_code == 403
    assert submit(client, url).status_code == 403


def test_resident_updates_only_quarter_and_category(client):
    url = create_report(client)
    assert submit(client, url, owner_sub="sub-petrova").status_code == 400
    assert submit(client, url, quarter="south", category="unstable").status_code == 303
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert 'value="south" selected' in page
    assert 'value="unstable" selected' in page
