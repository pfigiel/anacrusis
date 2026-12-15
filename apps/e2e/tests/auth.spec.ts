import { expect, test } from '@playwright/test'
import { linkFrom } from '../support/inbox'
import { newEmail, password, signUp, signUpUnconfirmed } from '../support/sign-up'

test('a visitor creates an account, confirms the email, signs out and signs back in', async ({
  page,
}) => {
  const email = newEmail()

  await page.goto('/')
  await expect(page).toHaveURL('/sign-in')

  await page.getByRole('button', { name: 'Create an account instead' }).click()
  await page.getByLabel('Name').fill('Ada')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Create account' }).click()
  await expect(page.getByRole('status')).toContainText(email)

  await page.goto(await linkFrom(email, 'Confirm your email'))
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('banner')).toContainText(email)

  await page.getByRole('button', { name: 'Sign out' }).click()
  await expect(page).toHaveURL('/sign-in')
  await expect(page.getByRole('banner')).not.toContainText(email)
  await page.goto('/')
  await expect(page).toHaveURL('/sign-in')

  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/')
  await page.reload()
  await expect(page.getByRole('banner')).toContainText(email)
})

test('an unconfirmed email is turned away from sign-in', async ({ page }) => {
  const email = await signUpUnconfirmed(page)

  await page.goto('/sign-in')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page.getByRole('alert')).toHaveText(
    'Confirm your email first: we have sent you a new link.',
  )
  await expect(page).toHaveURL('/sign-in')
})

test('a wrong password is turned away with a reason', async ({ page }) => {
  const email = await signUp(page)

  await page.context().clearCookies()
  await page.goto('/sign-in')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill('not the password')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page.getByRole('alert')).toHaveText('Wrong email or password')
  await expect(page).toHaveURL('/sign-in')
})

test('a forgotten password is replaced through an emailed link', async ({ page }) => {
  const email = await signUp(page)
  const newPassword = 'a brand new password'

  await page.context().clearCookies()
  await page.goto('/sign-in')
  await page.getByRole('button', { name: 'Forgot your password?' }).click()
  await page.getByLabel('Email').fill(email)
  await page.getByRole('button', { name: 'Send me a link' }).click()
  await expect(page.getByRole('status')).toContainText(email)

  await page.goto(await linkFrom(email, 'Reset your password'))
  await expect(page).toHaveURL(/\/reset-password\?token=/)
  await page.getByLabel('New password', { exact: true }).fill(newPassword)
  await page.getByRole('button', { name: 'Save password' }).click()
  await expect(page.getByRole('status')).toHaveText(
    'Your password is changed. Sign in with the new one.',
  )

  await page.getByRole('button', { name: 'Back to sign in' }).click()
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password', { exact: true }).fill(newPassword)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL('/')
})

test('a session that ended elsewhere sends the user to sign in', async ({ page }) => {
  const email = await signUp(page)

  await page.goto('/todos')
  await expect(page.getByRole('banner')).toContainText(email)
  // What expiry or a password reset on another device leaves behind: a page without a session.
  await page.context().clearCookies()
  await page.getByLabel('New todo').fill('Never saved')
  await page.getByRole('button', { name: 'Add' }).click()

  await expect(page).toHaveURL('/sign-in')
  await expect(page.getByRole('banner')).not.toContainText(email)
})
