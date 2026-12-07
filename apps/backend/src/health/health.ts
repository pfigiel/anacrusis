import { sql } from 'drizzle-orm'
import { Hono } from 'hono'
import { db } from '../db'

export const health = new Hono().get('/', async (context) => {
  await db.execute(sql`select 1`)

  return context.json({ status: 'ok' })
})
