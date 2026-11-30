## 1. Сервис — toggleCardDone

- [ ] 1.1 Добавить асинхронную функцию `toggleCardDone(id, isDone)` в `server/services/cards.service.ts`: найти карточку по `id`, обновить `isDone`, вернуть `Card` или `null`; проверить отсутствие `req`/`res`/`status` в файле
- [ ] 1.2 Проверить TypeScript: `npx tsc --noEmit` — 0 ошибок

## 2. Middleware — validateToggleDone

- [ ] 2.1 Создать `server/middleware/validateToggleDone.ts`: проверить что `req.body.isDone` существует и является `boolean` (не `null`, не строка, не число); при ошибке — `res.status(400).json({ error: "..." })`, иначе `next()`
- [ ] 2.2 Проверить, что `false` проходит валидацию (falsy ≠ невалидно)

## 3. Контроллер — toggleDone

- [ ] 3.1 Добавить `toggleDone` в `server/controllers/cards.controller.ts`: прочитать `id` из `req.params.id` и `isDone` из `req.body`, вызвать `await cardsService.toggleCardDone(id, isDone)`; если `null` → `404 JSON`, иначе → `200 JSON` с карточкой
- [ ] 3.2 Убедиться, что контроллер не дублирует проверку `isDone` (валидация в middleware)

## 4. Роутер — PATCH /:id

- [ ] 4.1 Добавить строку `PATCH '/:id', validateToggleDone, cardsController.toggleDone` в `server/routes/cards.routes.ts`
- [ ] 4.2 Убедиться, что `PATCH '/:id'` стоит выше параметрических `DELETE '/:id'` (точное или параметрическое — порядок важен)

## 5. Клиент — API и переключатель

- [ ] 5.1 Добавить `toggleDoneCard(id, isDone)` в `client/src/api/cards.ts`: `PATCH /api/cards/${id}`, тело `{ isDone }`
- [ ] 5.2 Обновить `BoardCard.tsx`: добавить кнопку-переключатель, принимать `id` и `onToggleDone`, использовать `useMutation` с `invalidateQueries`, блокировать кнопку во время запроса
- [ ] 5.3 Обновить `BoardColumn.tsx`: передать `id` и `onToggleDone` в `BoardCard`
- [ ] 5.4 Проверить TypeScript клиента: `npx tsc --noEmit` — 0 ошибок

## 6. HTTP-проверки

- [ ] 6.1 Запустить сервер и проверить: PATCH с `true` → 200, PATCH с `false` → 200, PATCH с `{}` → 400, PATCH с `null` → 400, PATCH с `"true"` → 400, PATCH с `1` → 400, PATCH несуществующей → 404
- [ ] 6.2 Проверить сохранность: после PATCH GET возвращает обновлённую карточку, остальные поля не изменены
- [ ] 6.3 Проверить повторную установку того же значения → 200
- [ ] 6.4 Проверить, что GET/POST/DELETE продолжают работать

## 7. Браузерная проверка

- [ ] 7.1 Запустить клиент с сервером, проверить отображение кнопки «Выполнено» на карточках
- [ ] 7.2 Нажать кнопку: карточка зачёркивается, состояние сохраняется при обновлении страницы
- [ ] 7.3 Нажать повторно: отметка снимается, карточка становится обычной
