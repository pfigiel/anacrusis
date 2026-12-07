import { resolve } from 'node:path'
import { defineConfig } from '@neon/config/v1'

export default defineConfig({
  functions: {
    api: {
      name: 'API',
      // neon deploy resolves a relative source against the cwd rather than this file, unlike neon dev.
      source: resolve(import.meta.dirname, 'src/function.ts'),
      env: { WEB_ORIGIN: { value: process.env.WEB_ORIGIN, required: true } },
    },
  },
})
