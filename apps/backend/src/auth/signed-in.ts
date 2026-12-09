import { createMiddleware } from 'hono/factory'
import { authServer } from './auth-server'

export type SignedIn = { Variables: { user: typeof authServer.$Infer.Session.user } }

export const signedIn = createMiddleware<SignedIn>(async (context, next) => {
  const session = await authServer.api.getSession({ headers: context.req.raw.headers })

  if (session === null) return context.text('Sign in first', 401)

  context.set('user', session.user)
  await next()
})
