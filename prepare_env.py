"""Create local lab credentials. Existing .env files are never overwritten."""
from pathlib import Path
import os
import secrets

target = Path(__file__).resolve().parent / ".env"
if target.exists():
    print("Existing .env kept. No credentials changed.")
    raise SystemExit(0)
values = {
    "SECRET_KEY": secrets.token_hex(32),
    "METER_TOKEN": secrets.token_hex(32),
    "NATS_TOKEN": secrets.token_hex(32),
    "OIDC_CLIENT_SECRET": secrets.token_hex(32),
    "CLIENT_SECRET_SOC": secrets.token_hex(32),
    "KC_ADMIN_PASSWORD": secrets.token_urlsafe(24),
    "CITY_TEST_PASSWORD": secrets.token_urlsafe(24),
    "PUBLIC_URL": "http://grid.city.localhost:8080",
    "OIDC_ISSUER": "http://auth.city.localhost:8080/realms/city",
    "OIDC_CLIENT_ID": "grid",
    "NATS_URL": "nats://nats:4222",
    "COOKIE_SECURE": "0",
}
for district in ("CITYHALL", "BANK", "HOSPITAL"):
    values[f"CLIENT_SECRET_{district}"] = secrets.token_hex(32)
fd = os.open(target, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as stream:
    stream.write("# Local lab credentials. Never commit or submit this file.\n")
    for key, value in values.items():
        stream.write(f"{key}={value}\n")
print("Created local .env with random credentials; values are not printed.")
