import { Hono } from 'hono'
import { auth } from './auth'
import { health } from './health'
import { smtpProbe } from './smtp-probe'
import { todos } from './todos'

export const app = new Hono()
  .basePath('/api')
  .route('/auth', auth)
  .route('/health', health)
  .route('/smtp-probe', smtpProbe)
  .route('/todos', todos)
