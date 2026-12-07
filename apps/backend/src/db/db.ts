import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

const pool = new Pool({ connectionString: process.env.DATABASE_URL })

// pg emits a connection the server drops while idle as an error, which crashes the process if unhandled.
pool.on('error', (error) => console.error(error))

export const db = drizzle({ client: pool, casing: 'snake_case' })
