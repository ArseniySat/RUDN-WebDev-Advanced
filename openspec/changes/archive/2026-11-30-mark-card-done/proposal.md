## Why

У карточки есть признак `isDone`, который приходит с сервера, но изменить его невозможно — на доске нет элемента управления для установки отметки «выполнено». Из-за этого фильтр выполненных карточек в шапке бесполезен: скрывать нечего, кроме карточек, которые были отмечены изначально.

## What Changes

- Добавить `PATCH /cards/:id` для частичного изменения поля `isDone`
- Сервер принимает `{ "isDone": true }` или `{ "isDone": false }`, отвечает `200` с обновлённой карточкой
- Неверный тип `isDone` (отсутствует, `null`, строка, число) → `400 JSON` через middleware
- Удалённая карточка → `404 JSON`
- Клиент получает кнопку-переключатель на карточке с состоянием и обработкой ошибок

## Capabilities

### New Capabilities
- `mark-card-done`: Частичное изменение поля `isDone` через `PATCH /cards/:id`. Сервер принимает `{ "isDone": boolean }`, возвращает `200` с обновлённой карточкой, `400 JSON` при неверном типе, `404 JSON` при отсутствии карточки. Клиент добавляет переключатель «Выполнено» с блокировкой во время запроса.

### Modified Capabilities
<!-- Нет существующих спецификаций для изменения -->

## Impact

| Область | Влияние |
|---|---|
| `server/services/cards.service.ts` | Новая асинхронная функция `toggleCardDone(id, isDone)` |
| `server/routes/cards.routes.ts` | `PATCH '/:id'` с middleware перед контроллером |
| `server/middleware/` | Новый `validateToggleDone.ts` |
| `server/controllers/cards.controller.ts` | Новый `toggleDone` — вызывает сервис, выбирает 200/404 |
| `client/src/api/cards.ts` | Новая функция `toggleDoneCard(id, isDone)` |
| `client/src/components/BoardCard/BoardCard.tsx` | Кнопка-переключатель с `useMutation` |
