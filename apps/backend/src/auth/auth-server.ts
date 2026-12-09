import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { oAuthProxy } from 'better-auth/plugins/oauth-proxy'
import { db } from '../db'
import { sendEmail } from '../email'
import { accountsTable } from './db/accounts-table'
import { sessionsTable } from './db/sessions-table'
import { usersTable } from './db/users-table'
import { verificationsTable } from './db/verifications-table'

// The web app proxies /api to this server, so its origin is the one the browser sees and signs in on.
const webOrigin = process.env.WEB_ORIGIN

export const authServer = betterAuth({
  baseURL: webOrigin,
  // BETTER_AUTH_SECRET is read from the environment.
  database: drizzleAdapter(db, {
    provider: 'pg',
    usePlural: true,
    schema: {
      users: usersTable,
      sessions: sessionsTable,
      accounts: accountsTable,
      verifications: verificationsTable,
    },
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: ({ user, url }) =>
      sendEmail({
        to: user.email,
        subject: 'Reset your password',
        text: `Someone asked to reset the password for ${user.email}. If it was you, choose a new one here within the hour:\n\n${url}\n\nIf it was not, ignore this email; the password stays as it is.`,
      }),
  },
  emailVerification: {
    // Also on sign-in, so an expired link costs only another attempt.
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: ({ user, url }) =>
      sendEmail({
        to: user.email,
        subject: 'Confirm your email',
        text: `Confirm ${user.email} to finish creating your account, within the hour:\n\n${url}`,
      }),
  },
  socialProviders: {
    google: {
      // Left empty without credentials, so the app runs and only Google sign-in fails.
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    },
  },
  plugins: [
    // Google redirects only to addresses registered with it, so a preview signs in through
    // production, which hands the profile back. currentURL, because the request URL is this
    // server's own address rather than the web app's.
    oAuthProxy({ productionURL: process.env.PRODUCTION_WEB_ORIGIN, currentURL: webOrigin }),
  ],
})
