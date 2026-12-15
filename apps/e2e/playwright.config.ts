import { defineConfig, devices } from '@playwright/test'
import {
  apiOrigin,
  apiPort,
  appPort,
  appUrl,
  databaseUrl,
  mailpitSmtpPort,
} from './support/servers'

const repoRoot = new URL('../..', import.meta.url).pathname

// Never reused: a server already on these ports may be running code other than what is under test.
const reuseExistingServer = false

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: process.env.CI !== undefined,
  retries: process.env.CI === undefined ? 0 : 1,
  expect: { timeout: 10_000 },
  use: { ...devices['Desktop Chrome'], baseURL: appUrl, trace: 'retain-on-failure' },
  webServer: [
    {
      command: 'pnpm --filter @anacrusis/backend dev',
      cwd: repoRoot,
      url: `${apiOrigin}/api/health`,
      reuseExistingServer,
      env: {
        PORT: String(apiPort),
        WEB_ORIGIN: appUrl,
        DATABASE_URL: databaseUrl,
        SMTP_PORT: String(mailpitSmtpPort),
      },
    },
    {
      command: `pnpm --filter @anacrusis/web dev --port ${appPort}`,
      cwd: repoRoot,
      url: appUrl,
      reuseExistingServer,
      env: {
        API_ORIGIN: apiOrigin,
      },
    },
  ],
})
