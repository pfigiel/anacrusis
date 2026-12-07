import { Hono } from 'hono'
import { webCors } from './cors'
import { health } from './health'

export const app = new Hono().basePath('/api').use(webCors).route('/health', health)
