
# Fastify сервер с Pug
Создан сервер на Fastify с использованием шаблонизатора Pug и раздачей статики.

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


### Использовано
* Fastify
* Pug
* @fastify/static
* @fastify/view
* @fastify/formbody

### Доступно
http://localhost:3000 - главная страница 

http://localhost:3000/users - список пользователей 

http://localhost:3000/users/create - форма создания пользователя 
