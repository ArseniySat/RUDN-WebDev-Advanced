# server-side-filter Specification

## Purpose
Позволяет клиенту запрашивать у сервера только невыполненные карточки через query-параметр hideDone, устраняя передачу лишних данных по сети.

## Requirements

### Requirement: GET /cards поддерживает hideDone

Система SHALL принимать query-параметр hideDone (boolean) в GET /cards и фильтровать карточки по отметке выполнения на стороне сервера.

#### Scenario: GET без параметра — все карточки
- **WHEN** клиент отправляет GET /cards без query-параметров
- **THEN** сервер возвращает 200 и массив всех карточек (без WHERE в SQL)

#### Scenario: GET с hideDone=false — все карточки
- **WHEN** клиент отправляет GET /cards?hideDone=false
- **THEN** сервер возвращает 200 и массив всех карточек

#### Scenario: GET с hideDone=true — только невыполненные
- **WHEN** клиент отправляет GET /cards?hideDone=true
- **THEN** сервер возвращает 200 и массив только невыполненных карточек (WHERE is_done = $1)

#### Scenario: Неверное значение hideDone → 400
- **WHEN** клиент отправляет GET /cards?hideDone=yes
- **THEN** сервер возвращает 400 JSON с описанием ошибки

#### Scenario: Пустое значение hideDone → 400
- **WHEN** клиент отправляет GET /cards?hideDone=
- **THEN** сервер возвращает 400 JSON с описанием ошибки

#### Scenario: Повторяющееся hideDone → 400
- **WHEN** клиент отправляет GET /cards?hideDone=true&hideDone=false
- **THEN** сервер возвращает 400 JSON с описанием ошибки

#### Scenario: Нет подходящих карточек → 200 и []
- **WHEN** клиент отправляет GET /cards?hideDone=true и все карточки выполнены
- **THEN** сервер возвращает 200 и пустой массив []

### Requirement: SQL использует параметризованные запросы

Система SHALL использовать параметризованные SQL-запросы с $1 для передачи значения фильтра. Строковая интерполяция значений в тексте запроса запрещена.

#### Scenario: Фильтр включён — WHERE с $1
- **WHEN** клиент отправляет GET /cards?hideDone=true
- **THEN** сервер выполняет SELECT с WHERE is_done = $1 и параметром [false]

#### Scenario: Фильтр выключен — без WHERE
- **WHEN** клиент отправляет GET /cards без hideDone
- **THEN** сервер выполняет SELECT без условия WHERE

### Requirement: Клиент передаёт hideDone в запросе

Клиент SHALL включать hideDone в queryKey useQuery и передавать его через queryFn. После создания, удаления и изменения isDone клиент должен инвалидировать выборку с текущим значением фильтра.

#### Scenario: Переключение фильтра → новый HTTP-запрос
- **WHEN** пользователь нажимает «Скрыть выполненные»
- **THEN** клиент отправляет новый GET /cards?hideDone=true

#### Scenario: Пустая выборка → пустая колонка
- **WHEN** все карточки выполнены и фильтр включён
- **THEN** клиент отображает пустую колонку без сообщения об ошибке
