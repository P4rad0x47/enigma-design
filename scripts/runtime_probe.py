"""Exercise the local lab through real Keycloak login and HTTP routes."""
import html
import json
import os
import re
import sqlite3

import requests

base = "http://grid.city.localhost:8080"


def csrf(response):
    match = re.search(r'name="csrf_token"[^>]*value="([^"]+)"', response.text)
    assert match, f"CSRF field missing, HTTP {response.status_code}"
    return html.unescape(match.group(1))


def login(username):
    client = requests.Session()
    client.trust_env = False
    cookie_file = os.environ.get("LAB_COOKIE_FILE")
    if cookie_file:
        with open(cookie_file, encoding="utf-8") as stream:
            browser_sessions = json.load(stream)
        for cookie in browser_sessions[username]:
            client.cookies.set(cookie["name"], cookie["value"], domain=cookie["domain"], path=cookie["path"], secure=cookie.get("secure", False))
        assert client.get(base + "/", timeout=20).status_code == 200
        print(f"PASS authenticated session from real Chromium/Keycloak login: {username}", flush=True)
        return client
    page = client.get(base + "/auth/login", timeout=60)
    assert page.status_code == 200, f"OIDC login page: {page.status_code}"
    form = re.search(r'<form\b[^>]*\baction="([^"]+)"', page.text)
    assert form, "Keycloak login form missing"
    response = client.post(
        html.unescape(form.group(1)),
        data={"username": username, "password": os.environ["LAB_PASSWORD"], "credentialId": ""},
        timeout=90,
    )
    assert response.status_code == 200 and response.url.startswith(base + "/"), (
        f"OIDC did not return to grid: status={response.status_code}"
    )
    assert client.cookies.get("grid_session"), "No authenticated session cookie"
    print(f"PASS real Keycloak OIDC login: {username}", flush=True)
    return client


resident = login("ivanov")
other = login("petrova")
dispatcher = login("dispatcher")
page = resident.get(base + "/reports", timeout=15)
response = resident.post(base + "/reports", data={
    "csrf_token": csrf(page), "quarter": "north", "category": "outage",
}, allow_redirects=False, timeout=15)
assert response.status_code == 303, response.status_code
detail = response.headers["Location"]
assert resident.get(base + detail, timeout=15).status_code == 200
assert other.get(base + detail, timeout=15).status_code == 404
assert resident.get(base + "/journal", timeout=15).status_code == 403
assert dispatcher.get(base + "/journal", timeout=15).status_code == 200
print("PASS reports: create=303, owner=200, other=404; journal resident=403, dispatcher=200", flush=True)

page = resident.get(base + "/", timeout=15)
denied = resident.post(base + "/quarters/north/power", data={
    "csrf_token": csrf(page), "action": "off", "reason": "local regression check",
}, allow_redirects=False, timeout=15)
assert denied.status_code == 403, denied.status_code
denied_csrf = dispatcher.post(base + "/quarters/north/power", data={
    "action": "off", "reason": "local regression check",
}, allow_redirects=False, timeout=15)
assert denied_csrf.status_code == 400, denied_csrf.status_code
page = dispatcher.get(base + "/", timeout=15)
allowed = dispatcher.post(base + "/quarters/north/power", data={
    "csrf_token": csrf(page), "action": "off", "reason": "local regression check",
}, allow_redirects=False, timeout=15)
assert allowed.status_code == 302, allowed.status_code
with sqlite3.connect("/data/grid.sqlite") as db:
    actor, action = db.execute("SELECT actor, action FROM commands ORDER BY id DESC LIMIT 1").fetchone()
    assert actor == "dispatcher" and action == "off", (actor, action)
print("PASS power command: resident=403, no CSRF=400, dispatcher=302, recorded actor=dispatcher", flush=True)

client = requests.Session()
client.trust_env = False
assert client.get(base + "/api/v1/meters", timeout=15).status_code == 403
headers = {"X-Meter-Token": os.environ["METER_TOKEN"]}
current = client.get(base + "/api/v1/meters", headers=headers, timeout=15).json()["m-north-1"]
valid = client.post(base + "/api/v1/readings", headers=headers, json={
    "meter_id": "m-north-1", "value": current + 1,
}, timeout=15)
assert valid.status_code == 200, valid.status_code
invalid = client.post(base + "/api/v1/readings", headers=headers, json={
    "meter_id": "m-north-1", "value": current,
}, timeout=15)
assert invalid.status_code == 422, invalid.status_code
print("PASS meter API: missing token=403, valid reading=200, backward reading=422", flush=True)
print("HTTP_REGRESSION_COMPLETE", flush=True)
