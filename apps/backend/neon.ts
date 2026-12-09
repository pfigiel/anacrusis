import { resolve } from 'node:path'
import { defineConfig } from '@neon/config/v1'

export default defineConfig({
  functions: {
    api: {
      name: 'API',
      // neon deploy resolves a relative source against the cwd rather than this file, unlike neon dev.
      source: resolve(import.meta.dirname, 'src/function.ts'),
      env: {
        WEB_ORIGIN: { value: process.env.WEB_ORIGIN, required: true },
        PRODUCTION_WEB_ORIGIN: { value: process.env.PRODUCTION_WEB_ORIGIN, required: true },
        BETTER_AUTH_SECRET: { value: process.env.BETTER_AUTH_SECRET, required: true },
        GOOGLE_CLIENT_ID: { value: process.env.GOOGLE_CLIENT_ID, required: true },
        GOOGLE_CLIENT_SECRET: { value: process.env.GOOGLE_CLIENT_SECRET, required: true },
        BREVO_API_KEY: { value: process.env.BREVO_API_KEY, required: true },
        EMAIL_FROM: { value: process.env.EMAIL_FROM, required: true },
      },
    },
  },
})
