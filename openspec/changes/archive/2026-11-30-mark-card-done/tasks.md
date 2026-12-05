## 1. Сервис — toggleCardDone

- [x] 1.1 Добавить асинхронную функцию `toggleCardDone(id, isDone)` в `server/services/cards.service.ts`: найти карточку по `id`, обновить `isDone`, вернуть `Card` или `null`; проверить отсутствие `req`/`res`/`status` в файле
- [x] 1.2 Проверить TypeScript: `npx tsc --noEmit` — 0 ошибок

## 2. Middleware — validateToggleDone

- [x] 2.1 Создать `server/middleware/validateToggleDone.ts`: проверить что `req.body.isDone` существует и является `boolean` (не `null`, не строка, не число); при ошибке — `res.status(400).json({ error: "..." })`, иначе `next()`
- [x] 2.2 Проверить, что `false` проходит валидацию (falsy ≠ невалидно)

## 3. Контроллер — toggleDone

- [x] 3.1 Добавить `toggleDone` в `server/controllers/cards.controller.ts`: прочитать `id` из `req.params.id` и `isDone` из `req.body`, вызвать `await cardsService.toggleCardDone(id, isDone)`; если `null` → `404 JSON`, иначе → `200 JSON` с карточкой
- [x] 3.2 Убедиться, что контроллер не дублирует проверку `isDone` (валидация в middleware)

## 4. Роутер — PATCH /:id

- [x] 4.1 Добавить строку `PATCH '/:id', validateToggleDone, cardsController.toggleDone` в `server/routes/cards.routes.ts`
- [x] 4.2 Убедиться, что `PATCH '/:id'` стоит выше параметрических `DELETE '/:id'` (точное или параметрическое — порядок важен)

## 5. Клиент — API и переключатель

- [x] 5.1 Добавить `toggleDoneCard(id, isDone)` в `client/src/api/cards.ts`: `PATCH /api/cards/${id}`, тело `{ isDone }`
- [x] 5.2 Обновить `BoardCard.tsx`: добавить кнопку-переключатель, принимать `id` и `onDelete`, использовать `useMutation` с `invalidateQueries`, блокировать кнопку во время запроса, выводить ошибку
- [x] 5.3 Обновить `BoardColumn.tsx`: передать `id`, `key` и `onDeleteCard` в `BoardCard`
- [x] 5.4 Обновить `App.tsx`: подключить `deleteCard` и `deleteCardMutate`, передать `onDeleteCard` в `BoardColumn`
- [x] 5.5 Обновить `BoardCard.module.css`: стили для `.actions`, `.toggleButton`, `.deleteButton`, `.error`
- [x] 5.6 Проверить TypeScript клиента: `tsc -b` — 0 ошибок

## 6. HTTP-проверки

- [x] 6.1 PATCH с `true` → 200, PATCH с `false` → 200, PATCH с `{}` → 400, PATCH с `null` → 400, PATCH с `"true"` → 400, PATCH с `1` → 400, PATCH несуществующей → 404
- [x] 6.2 После PATCH GET возвращает обновлённую карточку, остальные поля (title, isUrgent) не изменены
- [x] 6.3 Повторная установка того же значения → 200
- [x] 6.4 GET /cards → 200, POST /cards → 201, DELETE /cards/:id → 204 — продолжают работать
- [x] 6.5 Сервис не содержит `req`, `res`, `status`

## 7. Сборка клиента

- [x] 7.1 `npm run build` (tsc -b && vite build) — 0 ошибок, 73 модуля, dist создан

## 8. Ручная проверка пользователя

- [x] 8.1 Создание тестовой карточки
- [x] 8.2 Установка отметки «Выполнено» и сохранение после обновления страницы
- [x] 8.3 Снятие отметки и сохранение состояния после обновления страницы
- [x] 8.4 Удаление тестовой карточки
- [x] 8.5 Сервер между действиями не перезапускался
