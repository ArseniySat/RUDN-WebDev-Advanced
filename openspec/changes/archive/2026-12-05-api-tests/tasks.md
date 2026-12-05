# Tasks: API Tests

## T-1: Тестовая инфраструктура
- [x] T-1.1 Установить vitest, supertest, @types/supertest
- [x] T-1.2 Добавить скрипты test, test:watch в package.json
- [x] T-1.3 Создать `vitest.config.ts` — setupFiles, environment, fileParallelism
- [x] T-1.4 Создать `tests/loadEnv.ts` — загрузка .env.test без импортов
- [x] T-1.5 Создать `tests/setup.ts` — предохранитель через new URL, resetDb
- [x] T-1.6 Создать `.env.test` с DATABASE_URL kanban_test
- [x] T-1.7 Создать `.env.example`
- [x] T-1.8 Добавить .env.test в .gitignore
- [x] T-1.9 Создать базу kanban_test, выполнить schema.sql + seed.sql
- [x] T-1.10 Разделить app.ts (экспорт) и index.ts (listen)
- [x] T-1.11 Добавить skipLibCheck: true в tsconfig.json

## T-2: Smoke-тесты
- [x] T-2.1 `tests/smoke/cards.smoke.test.ts` — GET /cards → 200 + массив
- [x] T-2.2 `tests/smoke/not-found.smoke.test.ts` — GET /nonexistent → 404 + error

## T-3: Интеграционные тесты
- [x] T-3.1 `tests/cards.integration.test.ts` — GET /cards (200, 3 карточки, поля, типы)
- [x] T-3.2 `tests/cards.integration.test.ts` — POST /cards (201, id, флаги, сравнение по id)
- [x] T-3.3 `tests/cards.integration.test.ts` — PATCH /cards/:id (переключение isDone, сохранение полей)
- [x] T-3.4 `tests/cards.integration.test.ts` — DELETE /cards/:id (204, res.text === "", сравнение списков)
- [x] T-3.5 `tests/cards.integration.test.ts` — GET /cards?hideDone=true (только невыполненные)
- [x] T-3.6 `tests/cards.integration.test.ts` — GET /cards?hideDone=false (все карточки)

## T-4: Фактическая проверка
- [x] T-4.1 Запустить все тесты дважды — оба прогона зелёные
- [x] T-4.2 Запустить каждый файл отдельно — все проходят
- [x] T-4.3 Проверка типов: tsc --noEmit, код 0
- [x] T-4.4 npm run dev запускается
- [x] T-4.5 Контрольный diff серверной реализации относительно ad23a0c — пустой
