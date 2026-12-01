## KAN-5: Серверный фильтр «скрыть выполненные»

### Что сделано

- **Сервер:** репозиторий принимает boolean filter, использует два SQL-текста (с WHERE и без). Контроллер валидирует hideDone (boolean, один параметр, 400 при ошибке). Сервис передаёт boolean в репозиторий.
- **Клиент:** fetchCards передаёт hideDone как query param, queryKey включает `{ hideDone }`. BoardColumn не фильтрует локально. Mutation инвалидируют `["cards", { hideDone }]`.
- **OpenSpec:** proposal.md, spec.md, design.md, tasks.md созданы и архивированы. Спецификация синхронизирована в `openspec/specs/server-side-filter/spec.md`.

### Результаты проверок

- [x] GET без параметра → все карточки (200)
- [x] GET ?hideDone=false → все карточки (200)
- [x] GET ?hideDone=true → только невыполненные (200)
- [x] hideDone=yes → 400 JSON
- [x] hideDone= (пустой) → 400 JSON
- [x] hideDone=true&hideDone=false (дубликат) → 400 JSON
- [x] Нет подходящих карточек → 200 и []
- [x] SQL без WHERE при выключенном фильтре
- [x] SQL с WHERE is_done = $1 и [false] при включённом
- [x] TypeScript сервера проходит
- [x] npm run build клиента проходит
- [x] SQL только в repositories/
- [ ] Браузерная проверка (ожидает подтверждения пользователя)

### Отклонения

Документация OpenSpec (proposal, spec, design, tasks) закоммичена **после** реализации кода (коммиты 4–6 после 1–3). Это связано с порядком создания OpenSpec-изменения: артефакты создавались после реализации, а не до.
