
# Fastify сервер с базой данных SQLite
Создан сервер на Fastify с использованием шаблонизатора Pug и базы данных.

## Запуск
```bash
npm install
mkdir public
node server.js
```

### Эндпоинты
| Метод | Путь | Описание |
|-------|------|----------|
| GET | `/` | Главная страница |
| GET | `/users` | Список пользователей |
| GET | `/users/create` | Форма создания пользователя|
| POST | `/users` | Добавить пользователя |
| GET | `/users/:id/edit` | Форма редактирования пользователя |
| POST | `/users/:id` | Обновить пользователя |
| POST | `/users/:id/delete` | Удалить пользователя |


### Использовано
* Fastify
* Pug
* @fastify/static
* @fastify/view
* @fastify/formbody
* SQLite (better-sqlite3)

### Доступно
http://localhost:3000 - главная страница 

http://localhost:3000/users - список пользователей 

http://localhost:3000/users/create - форма создания пользователя 

http://localhost:3000/users/1/edit — форма редактирования (для id=1)
