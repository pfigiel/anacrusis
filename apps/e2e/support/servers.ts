// Ports of their own, so the suite runs beside `pnpm dev` on 3000 and 5173.
export const apiPort = 3100
export const appPort = 5273

// The e2e database in apps/backend/compose.yaml.
export const databaseUrl = 'postgres://postgres:postgres@localhost:5433/postgres'

export const apiUrl = `http://localhost:${apiPort}/api`
export const appUrl = `http://localhost:${appPort}`
