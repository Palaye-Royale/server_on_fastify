const fastify = require('fastify')({ logger: true })
const path = require('path')

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, 'public'),
  prefix: '/public/'
})

fastify.register(require('@fastify/view'), {
  engine: {
    pug: require('pug')
  },
  root: path.join(__dirname, 'views')
})

fastify.register(require('@fastify/formbody'))

let users = [
  { id: 1, name: 'Алёна О', email: 'alyona@mail.ru' },
  { id: 2, name: 'Валентина К', email: 'valya@mail.ru' },
  { id: 3, name: 'Анетта К', email: 'anetta@mail.ru' }
]

fastify.get('/', async (request, reply) => {
  return reply.view('index.pug')
})

fastify.get('/users', async (request, reply) => {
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
  
  const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1
  const newUser = { id: newId, name: name, email: email }
  
  users.push(newUser)
  
  return reply.redirect('/users')
})

fastify.listen({ port: 3000 }, (err) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
})