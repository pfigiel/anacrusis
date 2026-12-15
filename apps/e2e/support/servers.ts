// Ports of their own, so the suite runs beside `pnpm dev` on 3000 and 5173.
export const apiPort = 3100
export const appPort = 5273

// The e2e database and inbox in apps/backend/compose.yaml.
export const databaseUrl = 'postgres://postgres:postgres@localhost:5433/postgres'
export const mailpitUrl = 'http://localhost:8026'
export const mailpitSmtpPort = 1026

export const apiOrigin = `http://localhost:${apiPort}`
export const appUrl = `http://localhost:${appPort}`
