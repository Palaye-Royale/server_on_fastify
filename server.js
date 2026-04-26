const fastify = require('fastify')({ logger: true })
const path = require('path')
const Database = require('better-sqlite3')

const db = new Database('users.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
  )
`)

const count = db.prepare('SELECT COUNT(*) as count FROM users').get()
if (count.count === 0) {
  const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)')
  insert.run('Алёна О', 'alyona@mail.ru')
  insert.run('Валентина К', 'valya@mail.ru')
  insert.run('Анетта К', 'anetta@mail.ru')
}

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public')
})

fastify.register(require('@fastify/view'), {
  engine: {
    pug: require('pug')
  },
  root: path.join(__dirname, 'views')
})

fastify.register(require('@fastify/formbody'))

fastify.get('/', async (request, reply) => {
  return reply.redirect('/users')
})

fastify.get('/users', async (request, reply) => {
  const users = db.prepare('SELECT * FROM users').all()
  return reply.view('users.pug', { users: users })
})

fastify.get('/users/create', async (request, reply) => {
  return reply.view('create-user.pug')
})

fastify.post('/users', async (request, reply) => {
  const { name, email } = request.body
  
  if (!name || !email) {
    return reply.status(400).send('Имя и email обязательны')
  }
  
  try {
    const insert = db.prepare('INSERT INTO users (name, email) VALUES (?, ?)')
    insert.run(name, email)
    return reply.redirect('/users')
  } catch (error) {
    if (error.message.includes('UNIQUE')) {
      return reply.status(400).send('Пользователь с таким email уже существует')
    }
    return reply.status(500).send('Ошибка при добавлении')
  }
})

fastify.get('/users/:id/edit', async (request, reply) => {
  const { id } = request.params
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(id)
  
  if (!user) {
    return reply.status(404).send('Пользователь не найден')
  }
  
  return reply.view('edit-user.pug', { user: user })
})

fastify.post('/users/:id', async (request, reply) => {
  const { id } = request.params
  const { name, email } = request.body
  
  try {
    const update = db.prepare('UPDATE users SET name = ?, email = ? WHERE id = ?')
    update.run(name, email, id)
    return reply.redirect('/users')
  } catch (error) {
    return reply.status(500).send('Ошибка при обновлении')
  }
})

fastify.post('/users/:id/delete', async (request, reply) => {
  const { id } = request.params
  
  const deleteUser = db.prepare('DELETE FROM users WHERE id = ?')
  deleteUser.run(id)
  
  return reply.redirect('/users')
})

fastify.listen({ port: 3000 }, (err) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
})