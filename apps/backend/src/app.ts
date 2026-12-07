import { Hono } from 'hono'
import { webCors } from './cors'
import { health } from './health'
import { todos } from './todos'

export const app = new Hono()
  .basePath('/api')
  .use(webCors)
  .route('/health', health)
  .route('/todos', todos)
