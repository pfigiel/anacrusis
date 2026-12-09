import { expect, test } from '@playwright/test'
import { signUp } from '../support/sign-up'

test('the home screen greets the visitor and shows the API is up', async ({ page }) => {
  await signUp(page)
  await page.goto('/')

  await expect(page.getByRole('banner')).toContainText('Anacrusis')
  await expect(page.getByRole('heading', { name: 'Hello, world' })).toBeVisible()
  await expect(page.getByText('The API is up')).toBeVisible()
})
