import { createAuthClient } from 'better-auth/client'

// Calls /api/auth on the page's own origin, and throws on an error instead of returning it.
export const authClient = createAuthClient({ fetchOptions: { throw: true } })
