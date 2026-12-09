import type { Page } from '@playwright/test'
import { linkFrom } from './inbox'
import { appUrl } from './servers'

export const password = 'correct horse battery'

// The e2e database lives as long as its container, so every account needs an address of its own.
export const newEmail = () => `user-${crypto.randomUUID()}@example.com`

// An account with its email unconfirmed, made through the API for tests about something else.
export const signUpUnconfirmed = async (page: Page, email = newEmail()) => {
  const response = await page.request.post('/api/auth/sign-up/email', {
    data: { name: 'Test user', email, password, callbackURL: '/' },
    // Better Auth rejects a request without the origin it trusts, which a browser always sends.
    headers: { Origin: appUrl },
  })

  if (!response.ok()) throw new Error(`Sign-up failed with ${response.status()}`)

  return email
}

// Confirmed through the emailed link, which also signs the page in.
export const signUp = async (page: Page, email = newEmail()) => {
  await signUpUnconfirmed(page, email)
  await page.goto(await linkFrom(email, 'Confirm your email'))

  return email
}
