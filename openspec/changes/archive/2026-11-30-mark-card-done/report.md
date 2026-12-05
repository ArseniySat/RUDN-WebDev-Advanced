# Report: mark-card-done (KAN-4)

## Изменённые файлы

### Сервер (4 файла)
- `server/services/cards.service.ts` — добавлена асинхронная функция `toggleCardDone(id, isDone): Promise<Card | null>`. Сервис не содержит `req`, `res`, статус-кодов.
- `server/middleware/validateToggleDone.ts` — middleware проверяет `typeof req.body.isDone === "boolean"`. `false` проходит валидацию.
- `server/controllers/cards.controller.ts` — функция `toggleDone`: вызывает сервис, возвращает 200 с карточкой или 404 JSON.
- `server/routes/cards.routes.ts` — строка `PATCH '/:id', validateToggleDone, cardsController.toggleDone` перед `DELETE '/:id'`.

### Клиент (5 файлов)
- `client/src/api/cards.ts` — добавлены `deleteCard(id)` (DELETE /api/cards/:id, response.ok, без json()) и `toggleDoneCard(id, isDone)` (PATCH /api/cards/:id).
- `client/src/components/BoardCard/BoardCard.tsx` — кнопка-переключатель с `useMutation`, блокировка кнопки на время запроса, вывод ошибки `role="alert"`, инвалидация кеша после успеха.
- `client/src/components/BoardCard/BoardCard.module.css` — стили `.actions`, `.toggleButton`, `.deleteButton`, `.error`.
- `client/src/components/BoardColumn/BoardColumn.tsx` — добавлены `key={card.id}`, `id={card.id}`, `onDeleteCard` prop.
- `client/src/App.tsx` — подключён `deleteCard` через `useMutation`, передан `onDeleteCard` в `BoardColumn`.

### Ограничение
Данные хранятся в переменной в памяти. При перезапуске сервера карточки восстанавливаются до начальных трёх.

## HTTP-проверки

| Запрос | Статус | Тело | OK |
|--------|--------|------|-----|
| `PATCH /cards/2` `{isDone: true}` | 200 | обновлённая карточка | ✅ |
| `PATCH /cards/2` `{isDone: false}` | 200 | обновлённая карточка | ✅ |
| `PATCH /cards/2` `{}` | 400 | `{error: "..."}` | ✅ |
| `PATCH /cards/2` `{isDone: null}` | 400 | `{error: "..."}` | ✅ |
| `PATCH /cards/2` `{isDone: "true"}` | 400 | `{error: "..."}` | ✅ |
| `PATCH /cards/2` `{isDone: 1}` | 400 | `{error: "..."}` | ✅ |
| `PATCH /cards/nonexistent` | 404 | `{error: "..."}` | ✅ |
| Повторный PATCH того же значения | 200 | карточка без изменений | ✅ |
| GET после PATCH | 200 | обновлённая карточка, поля сохранены | ✅ |
| GET /cards | 200 | массив карточек | ✅ |
| POST /cards | 201 | созданная карточка | ✅ |
| DELETE /cards/:id | 204 | пустое тело | ✅ |

## Проверки типов и сборки

- `tsc -b` (client) — 0 ошибок
- `npm run build` (tsc -b && vite build) — 73 модуля, dist создан за 210ms
- Сервер `tsc --noEmit` — 0 ошибок

## Ручная проверка пользователя

- Создание тестовой карточки — ✅
- Установка отметки «Выполнено» и сохранение после обновления страницы — ✅
- Снятие отметки и сохранение состояния после обновления страницы — ✅
- Удаление тестовой карточки — ✅
- Сервер между действиями не перезапускался — ✅
