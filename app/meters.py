"""Эмулятор счётчиков: раз в 10 секунд отправляет показания всех счётчиков в API Энергосети.

Запускается отдельным контейнером (сервис meters в compose.yaml): python -m app.meters
"""

import json
import os
import random
import sys
import time
import urllib.error
import urllib.request

GRID_URL = os.environ.get("GRID_URL", "http://grid:8000").rstrip("/")
TOKEN = os.environ.get("METER_TOKEN", "")
METERS = [f"m-{q}-{i}" for q in ("north", "south", "center", "river") for i in (1, 2)]
INTERVAL = int(os.environ.get("METER_INTERVAL", "10"))


def send(meter_id: str, value: int) -> int:
    req = urllib.request.Request(
        f"{GRID_URL}/api/v1/readings",
        data=json.dumps({"meter_id": meter_id, "value": value}).encode(),
        headers={"Content-Type": "application/json", "X-Meter-Token": TOKEN},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            return resp.status
    except urllib.error.HTTPError as e:
        return e.code


def current_values() -> dict[str, int]:
    """Последние принятые показания — чтобы после перезапуска продолжить с них, а не с нуля."""
    req = urllib.request.Request(f"{GRID_URL}/api/v1/meters", headers={"X-Meter-Token": TOKEN})
    while True:
        try:
            with urllib.request.urlopen(req, timeout=5) as resp:
                return {k: int(v) for k, v in json.load(resp).items()}
        except (OSError, ValueError):
            time.sleep(5)  # Энергосеть ещё не запустилась


def main() -> None:
    values = dict.fromkeys(METERS, 0) | current_values()
    print(
        json.dumps(
            {
                "district": "grid",
                "service": "meters",
                "level": "INFO",
                "event": "service.start",
                "outcome": "success",
                "msg": "эмулятор счётчиков запущен",
            }
        ),
        flush=True,
    )
    while True:
        for m in METERS:
            values[m] += random.randint(1, 20)
            try:
                status = send(m, values[m])
            except OSError:
                status = 0  # Энергосеть ещё не запустилась
            if status != 200:
                print(
                    json.dumps(
                        {
                            "district": "grid",
                            "service": "meters",
                            "level": "WARN",
                            "event": "service.error",
                            "outcome": "failure",
                            "msg": f"показание не принято: {status}",
                            "details": {"meter": m},
                        }
                    ),
                    flush=True,
                )
        time.sleep(INTERVAL)


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(0)
