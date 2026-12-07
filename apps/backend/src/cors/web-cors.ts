import { env } from 'hono/adapter'
import { cors } from 'hono/cors'

type CorsEnv = { WEB_ORIGIN: string }

export const webCors = cors({
  origin: (origin, context) => (origin === env<CorsEnv>(context).WEB_ORIGIN ? origin : null),
  allowHeaders: ['Content-Type'],
})
