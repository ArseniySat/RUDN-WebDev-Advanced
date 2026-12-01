## 1. Сервер: репозиторий с фильтрацией

- [x] 1.1 Добавить findAll с optional filter в репозиторий и проверить, что TypeScript проходит
- [x] 1.2 Использовать два фиксированных SQL-текста (с WHERE и без) и параметр $1

## 2. Сервер: сервис

- [x] 2.1 Обновить getAllCards для приёма boolean filter и передать в репозиторий

## 3. Сервер: контроллер

- [x] 3.1 Парсить query.hideDone, валидировать (boolean, один параметр) и возвращать 400 при ошибке
- [x] 3.2 Передать boolean filter в getAllCards

## 4. Клиент: fetchCards и queryKey

- [x] 4.1 Обновить fetchCards для приёма hideDone и передавать как query param
- [x] 4.2 Включить hideDone в queryKey useQuery в App.tsx

## 5. Клиент: убрать клиентскую фильтрацию

- [x] 5.1 Убрать local filter из BoardColumn
- [x] 5.2 Убедиться, что mutation инвалидируют ["cards", { hideDone }]

## 6. Проверки

- [x] 6.1 API: GET без параметра, с hideDone=false, с hideDone=true, неверные значения, пустой результат
- [x] 6.2 SQL: без WHERE при выключенном фильтре, $1 при включённом
- [x] 6.3 TypeScript сервера и npm run build клиента проходят
- [ ] 6.4 Браузерная проверка (ожидает подтверждения пользователя)
