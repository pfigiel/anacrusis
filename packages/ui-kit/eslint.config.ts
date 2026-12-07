import { defineConfig } from 'eslint/config'
import { react } from '@anacrusis/eslint-config'

export default defineConfig(react(import.meta.dirname))
