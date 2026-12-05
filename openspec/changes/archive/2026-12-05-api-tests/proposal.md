# Изменение: api-tests

## Why

Семинар 6 (авторизация) пропускается. Вместо стандартных проверок авторизации из SEMINAR-7.md необходимо реализовать два smoke-теста и пять интеграционных проверок карточек через Vitest + Supertest на существующем API.

## What Changes

- **2 smoke-теста**: GET /cards (200 + JSON-массив), GET /nonexistent (404 + error)
- **6 интеграционных тестов** (5 сценариев): GET /cards, POST /cards, PATCH /cards/:id, DELETE /cards/:id, GET /cards?hideDone=true (+ hideDone=false)
- Без регистрации, JWT, cookie, requireAuth, тестов токенов или коллекции Insomnia
- Пятый сценарий — GET /cards?hideDone=true (вариант существующего GET /cards)

## Impact

- Добавлена тестовая инфраструктура: vitest, supertest, test database kanban_test
- Разделение app.ts (экспорт) и index.ts (listen)
- Тестовые файлы: smoke (2) + integration (6)
- Серверная реализация (controllers, services, repositories, routes, middleware, db) сохранена из ad23a0c без изменений
