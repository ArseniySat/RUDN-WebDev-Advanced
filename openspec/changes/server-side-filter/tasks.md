## 1. Сервер: репозиторий с фильтрацией

- [ ] 1.1 Добавить findAll с optional filter в репозиторий и проверить, что TypeScript проходит
- [ ] 1.2 Использовать два фиксированных SQL-текста (с WHERE и без) и параметр $1

## 2. Сервер: сервис

- [ ] 2.1 Обновить getAllCards для приёма boolean filter и передать в репозиторий

## 3. Сервер: контроллер

- [ ] 3.1 Парсить query.hideDone, валидировать (boolean, один параметр) и возвращать 400 при ошибке
- [ ] 3.2 Передать boolean filter в getAllCards

## 4. Клиент: fetchCards и queryKey

- [ ] 4.1 Обновить fetchCards для приёма hideDone и передавать как query param
- [ ] 4.2 Включить hideDone в queryKey useQuery в App.tsx

## 5. Клиент: убрать клиентскую фильтрацию

- [ ] 5.1 Убрать local filter из BoardColumn
- [ ] 5.2 Убедиться, что mutation инвалидируют ["cards", { hideDone }]

## 6. Проверки

- [ ] 6.1 API: GET без параметра, с hideDone=false, с hideDone=true, неверные значения, пустой результат
- [ ] 6.2 SQL: без WHERE при выключенном фильтре, $1 при включённом
- [ ] 6.3 TypeScript сервера и npm run build клиента проходят
