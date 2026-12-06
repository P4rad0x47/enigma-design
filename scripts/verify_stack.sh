#!/usr/bin/env bash
set -euo pipefail
mkdir -p evidence
exec > >(tee evidence/stack.log) 2>&1
dc() { docker compose -p grid-ci -f compose.lab.yaml "$@"; }
finish() {
  result=$?
  if [ "$result" -ne 0 ]; then
    dc ps || true
    dc logs --tail 35 web soc passport || true
  fi
  dc down --volumes --remove-orphans || true
  exit "$result"
}
trap finish EXIT
python3 prepare_env.py
dc config --quiet
dc build web
dc up -d --no-build
for attempt in $(seq 1 100); do
  if curl --silent --fail --max-time 3 -H 'Host: grid.city.localhost:8080' http://127.0.0.1:8080/health; then break; fi
  sleep 3
done
test "$attempt" -lt 100
echo '=== CLEAN_START_AND_PORTS ==='
dc ps
test "$(dc port gateway 8080)" = '127.0.0.1:8080'
for service in web meters soc passport transport; do
  container=$(dc ps --all -q "$service")
  test -n "$container"
  test "$(docker inspect --format '{{.State.Running}}' "$container")" = true
  ports=$(docker port "$container")
  test -z "$ports"
done
echo 'PASS only gateway publishes 127.0.0.1:8080'
echo '=== USERS_AND_DATA_PERMISSIONS ==='
for service in web meters soc; do
  dc exec -T "$service" id
  test "$(dc exec -T "$service" id -u)" = 10001
done
dc exec -T web sh -c 'stat -c "data=%a owner=%u:%g" /data; test "$(stat -c %a /data)" = 750; test "$(stat -c %u /data)" = 10001'
dc exec -T web python --version
dc exec -T web gunicorn --version
echo '=== KEYCLOAK_DISCOVERY ==='
for attempt in $(seq 1 100); do
  if curl --silent --fail --max-time 3 -o /dev/null -H 'Host: auth.city.localhost:8080' http://127.0.0.1:8080/realms/city/.well-known/openid-configuration; then break; fi
  sleep 3
done
test "$attempt" -lt 100
echo 'PASS actual Keycloak discovery'
password=$(sed -n 's/^CITY_TEST_PASSWORD=//p' .env)
dc stop meters
export NODE_PATH=/tmp/grid-screens/node_modules
LAB_PASSWORD="$password" node scripts/capture_screens.cjs login
dc exec -T web sh -c 'cat > /tmp/grid-browser-sessions.json' < /tmp/grid-browser-sessions.json
dc exec -T -e LAB_COOKIE_FILE=/tmp/grid-browser-sessions.json web python -u - < scripts/runtime_probe.py
dc start meters
echo '=== LIVE_NATS_AND_SOC ==='
for attempt in $(seq 1 30); do
  counts=$(dc exec -T soc python -c 'import sqlite3; d=sqlite3.connect("/data/soc.sqlite"); print(d.execute("SELECT count(*) FROM logs WHERE district=?",("grid",)).fetchone()[0],d.execute("SELECT count(*) FROM alerts WHERE rule=?",("grid_alarm",)).fetchone()[0])' 2>/dev/null || true)
  read -r logs alerts <<< "$counts"
  if [[ ${logs:-0} -gt 0 && ${alerts:-0} -gt 0 ]]; then break; fi
  sleep 3
done
test "$attempt" -lt 30
echo "PASS SOC: grid logs=$logs; grid_alarm alerts=$alerts"
dc exec -T web python -c 'import sqlite3; d=sqlite3.connect("/data/grid.sqlite"); n=d.execute("SELECT count(*) FROM soc_incidents").fetchone()[0]; print("Grid received SOC incidents:",n); assert n>0'
LAB_PASSWORD="$password" node scripts/capture_screens.cjs evidence
dc ps
echo 'STACK_VERIFICATION_SUCCESS'
