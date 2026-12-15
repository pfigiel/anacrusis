import { Hono } from 'hono'
import { auth } from './auth'
import { health } from './health'
import { mailer } from './mailer'
import { todos } from './todos'

export const app = new Hono()
  .basePath('/api')
  .route('/auth', auth)
  .route('/health', health)
  .route('/mailer', mailer)
  .route('/todos', todos)
