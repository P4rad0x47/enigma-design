# Энергосеть — команда 4, БИС-24-1

Учебный район «Цифрового города»: восемь счётчиков, четыре квартала, пульт диспетчера, заявки жителей, события и SOC.

```bash
python3 prepare_env.py
docker compose -f compose.lab.yaml up --build -d
```

Windows: используйте python, если python3 недоступен. Нужны Docker/Compose и доступ к реестрам образов и PyPI. Keycloak готовится несколько минут.

Пульт: http://grid.city.localhost:8080. SOC: http://soc.city.localhost:8080. Учебные логины ivanov, petrova, dispatcher, analyst; пароль берётся из локального .env (CITY_TEST_PASSWORD). Генератор не выводит секреты на экран и не перезаписывает существующий файл.

- Пара 7: HARDEN.md.
- Пара 8: SNAPSHOT.md и CHECKLIST.md.
- Функции: FUNCTIONS.md. События: EVENTS.md.
- Фактические результаты внешнего прогона: evidence/ в финальном теге.
- Тесты: установить requirements-dev.txt и выполнить `python -m pytest -q`.

Общий город преподавателя: исходный compose.yaml после отдельной настройки ядра и сети city. Для автономной проверки: compose.lab.yaml.

Не отправляйте .env, базы SQLite и локальные тома. Подробные ограничения, состав и восстановление описаны в SNAPSHOT.md. Код учебного ядра и citykit получен из материалов курса; SOC включён как зависимость тестового стенда.
