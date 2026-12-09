import { Hono } from 'hono'
import { authServer } from './auth-server'

export const auth = new Hono().on(['GET', 'POST'], '/*', (context) =>
  authServer.handler(context.req.raw),
)
