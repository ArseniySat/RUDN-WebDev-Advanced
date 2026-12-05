# Design: API Tests

## Решение

### Стек тестирования
- **Vitest** — тест-раннер, понимает TypeScript из коробки
- **Supertest** — отправляет HTTP-запросы в Express-приложение внутри процесса (без network)

### Архитектура приложения
Сервер разбит на слои (сохранены из ad23a0c):
```
app.ts          — сборка Express (middleware, роуты, 404, error handler)
index.ts        — запуск app.listen(3001)
routes/         — маршрутизация
controllers/    — перевод HTTP ↔ задача
services/       — бизнес-логика
repositories/   — SQL + перевод row ↔ Card
db/             — pool, schema.sql, seed.sql
middleware/     — валидация (validateNewCard, validateToggleDone)
```

### Тестовая инфраструктура
- `tests/loadEnv.ts` — загрузка `.env.test` (без импортов, выполняется первым)
- `tests/setup.ts` — предохранитель базы через `new URL` + функция `resetDb()`
- `vitest.config.ts` — `setupFiles`, `environment: "node"`, `fileParallelism: false`
- `server/.env.test` — `DATABASE_URL=postgres://.../kanban_test` (в .gitignore)
- `tsconfig.json` — `skipLibCheck: true` для разрешения конфликта `@types/chai` с vitest v3

### Тестовые файлы
1. `tests/smoke/cards.smoke.test.ts` — 1 тест: GET /cards → 200 + массив
2. `tests/smoke/not-found.smoke.test.ts` — 1 тест: GET /nonexistent → 404 + error
3. `tests/cards.integration.test.ts` — 6 тестов (5 сценариев + hideDone=false)

### Особенности
- `beforeEach(resetDb)` — сброс базы через schema.sql + seed.sql перед каждым тестом
- `afterAll(pool.end)` — закрытие пула, чтобы npm test завершался
- `request(app)` — supertest работает с экспортированным `app`, без localhost
- `new URL(DATABASE_URL).pathname.split("/").pop()` — строгая проверка имени базы
- Контроллеры, сервис, репозиторий, маршруты, middleware, schema.sql, seed.sql сохранены из ad23a0c без изменений
