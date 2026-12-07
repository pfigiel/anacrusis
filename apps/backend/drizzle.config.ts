import { existsSync } from 'node:fs'
import { defineConfig } from 'drizzle-kit'

const localEnv = '.env.development'

// Fills in only what the environment leaves unset, so CI's DATABASE_URL wins; knip loads this from the
// repo root, where the file is absent.
if (existsSync(localEnv)) process.loadEnvFile(localEnv)

export default defineConfig({
  dialect: 'postgresql',
  // Postgres convention, and a column name is costly to change once a table holds data.
  casing: 'snake_case',
  schema: './src/*/db/*-table.ts',
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
})
