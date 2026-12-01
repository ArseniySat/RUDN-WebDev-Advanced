## Context

Сервер использует три слоя (роут → контроллер → сервис → репозиторий). Карточки хранятся в PostgreSQL, репозиторий уже реализован. Клиент использует React Query с zustand-фильтром «скрыть выполненные», который фильтрует на клиенте.

## Goals / Non-Goals

**Goals:**
- Серверная фильтрация через query-параметр hideDone;
- Клиент передаёт hideDone в queryKey и queryFn;
- Удаление клиентской фильтрации из BoardColumn;
- Валидация параметра на HTTP-уровне.

**Non-Goals:**
- Поиск, пагинация, сортировка;
- Авторизация;
- Изменение схемы БД.

## Decisions

### 1. Имя параметра: hideDone (boolean)
Альтернативы: `done`, `filter`, `status`. hideDone однозначно отражает семантику переключателя «скрыть выполненные». Boolean (true/false) — простая валидация, нет неоднозначности с пустой строкой.

### 2. Два фиксированных текста SQL
Альтернатива: динамическая склейка WHERE через массив условий. Два текста проще и безопаснее:
- `SELECT id, title, is_done, is_urgent FROM cards ORDER BY id ASC`
- `SELECT id, title, is_done, is_urgent FROM cards WHERE is_done = $1 ORDER BY id ASC`

Значение [false] передаётся через параметр.

### 3. Валидация в контроллере
Парсинг и валидация query-параметра происходят в контроллере, в сервис и репозиторий передаётся уже boolean. Это сохраняет границу слоёв.

### 4. queryKey с фильтром
Клиент включает hideDone в queryKey: `["cards", { hideDone }]`. При переключении React Query делает новый запрос.

## Risks / Trade-offs

[Risk] Одновременные запросы с разными фильтрами кэшируются отдельно.
→ Mitigation: queryKey содержит hideDone, React Query обрабатывает автоматически.

[Risk] Клиент может отправить hideDone при POST/PATCH.
→ Mitigation: middleware validateNewCard и validateToggleDone не смотрят query, параметр игнорируется.
