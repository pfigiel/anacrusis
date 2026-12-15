import { connect } from 'node:net'
import { connect as connectTls } from 'node:tls'
import { Hono } from 'hono'

const host = 'smtp-relay.brevo.com'

// The server's greeting proves the connection reached Brevo, not just some proxy accepting it.
const greetingOn = (port: number) =>
  new Promise<string>((resolve) => {
    const socket =
      port === 465 ? connectTls({ host, port, servername: host }) : connect({ host, port })

    socket.setTimeout(8000)
    socket.once('data', (data) => {
      resolve(data.toString().trim())
      socket.destroy()
    })
    socket.once('timeout', () => {
      resolve('timed out')
      socket.destroy()
    })
    socket.once('error', (error) => resolve(`error: ${error.message}`))
  })

export const smtpProbe = new Hono().get('/', async (context) => {
  const [p587, p2525, p465] = await Promise.all([
    greetingOn(587),
    greetingOn(2525),
    greetingOn(465),
  ])

  return context.json({ 587: p587, 2525: p2525, 465: p465 })
})
