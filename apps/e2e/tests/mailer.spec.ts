import { expect, test } from '@playwright/test'
import { textFrom } from '../support/inbox'
import { appUrl } from '../support/servers'
import { newEmail, signUp } from '../support/sign-up'

test('an email written on the mailer page reaches the user’s own inbox', async ({ page }) => {
  const email = await signUp(page)
  const subject = `Hello from the mailer ${crypto.randomUUID()}`

  await page.goto('/mailer')
  await expect(page.getByLabel('To', { exact: true })).toHaveValue(email)
  await expect(page.getByLabel('To', { exact: true })).not.toBeEditable()
  await page.getByLabel('Subject').fill(subject)
  await page.getByLabel('Message').fill('Sent from the end-to-end suite.')
  await page.getByRole('button', { name: 'Send' }).click()

  await expect(page.getByText(`Sent to ${email}.`)).toBeVisible()
  await expect(page.getByLabel('Subject')).toHaveValue('')
  expect(await textFrom(email, subject)).toContain('Sent from the end-to-end suite.')
})

test('in development the mailer opens Mailpit in a new tab', async ({ page }) => {
  await signUp(page)
  await page.goto('/mailer')

  const mailpit = page.waitForEvent('popup')
  await page.getByRole('button', { name: 'Open Mailpit' }).click()

  expect((await mailpit).url()).toBe('http://localhost:8025/')
})

test('the mailer ignores a recipient sent past the page', async ({ page }) => {
  const email = await signUp(page)
  const stranger = newEmail()
  const subject = `Relayed ${crypto.randomUUID()}`

  const response = await page.request.post('/api/mailer', {
    data: { to: stranger, subject, text: 'Should reach only the sender.' },
    headers: { Origin: appUrl },
  })

  expect(response.status()).toBe(204)
  expect(await textFrom(email, subject)).toContain('Should reach only the sender.')
})
