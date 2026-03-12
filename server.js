const fastify = require('fastify')()

fastify.register(require('@fastify/static'), {
  root: __dirname
})

fastify.get('/api', (request, reply) => {
  reply.send({ message: 'Запрос прошёл успешно' })
})

fastify.listen({ port: 3000 }, (err) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
})