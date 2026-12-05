# Report: api-tests

## Что сделано

### Инфраструктура
- Установлены vitest, supertest, @types/supertest
- Добавлены скрипты test, test:watch в package.json
- Создана тестовая база kanban_test с schema.sql и seed.sql
- Разделение app.ts (экспорт) и index.ts (listen)
- Загрузка .env.test через tests/loadEnv.ts до импорта pool.ts
- Предохранитель: строгая проверка имени базы через new URL + SELECT current_database()
- tsconfig.json: skipLibCheck: true для разрешения конфликта @types/chai с vitest v3

### Smoke-тесты (2)
- `tests/smoke/cards.smoke.test.ts` — GET /cards → 200 + JSON-массив
- `tests/smoke/not-found.smoke.test.ts` — GET /nonexistent → 404 + error

### Интеграционные тесты (6 тестов, 5 сценариев)
- `tests/cards.integration.test.ts`:
  1. GET /cards — 200, 3 карточки, проверка содержимого и типов полей
  2. POST /cards — 201, id, isDone=false, isUrgent=false, сравнение по id
  3. PATCH /cards/:id — переключение isDone, сохранение title/isUrgent
  4. DELETE /cards/:id — 204, res.text === "", сравнение списков
  5. GET /cards?hideDone=true — только 2 невыполненные карточки
  6. GET /cards?hideDone=false — все 3 карточки

## Результаты проверок

| Проверка | Результат |
|----------|-----------|
| npm test (все 8) | ✅ 3 passed, 8 passed |
| Smoke cards отдельно | ✅ 1 passed |
| Smoke not-found отдельно | ✅ 1 passed |
| Интеграция отдельно | ✅ 6 passed |
| tsc --noEmit | ✅ код 0 (skipLibCheck: true) |
| npm run dev | ✅ Сервер запущен |
| Контрольный diff (ad23a0c) | ✅ пустой (сервер не изменён) |
| Рабочее дерево | ✅ clean |

## Изменённое условие

Семинар 6 пропускается. 2 smoke-теста + 6 интеграционных тестов (5 сценариев) без авторизации, JWT, cookie.

## Примечание

Работа выполнена на verified базе ad23a0c из репозитория ArseniySat/RUDN-WebDev-Advanced.
Серверная реализация (controllers, services, repositories, routes, middleware, db) сохранена без изменений.
Документация восстановлена из резервной ветки feature/api-tests-backup и приведена в соответствие с окончательной реализацией.
