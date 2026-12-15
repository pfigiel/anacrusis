import { expect, test } from '@playwright/test'
import { signUp } from '../support/sign-up'

test('the sidebar moves between home and todos and marks the page shown', async ({ page }) => {
  const navigation = page.getByRole('navigation', { name: 'Navigation' })

  await signUp(page)
  await page.goto('/')
  await expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute(
    'aria-current',
    'page',
  )

  await navigation.getByRole('link', { name: 'Todos' }).click()
  await expect(page).toHaveURL(/\/todos$/)
  await expect(page.getByRole('heading', { name: 'Todos', level: 1 })).toBeVisible()
  await expect(navigation.getByRole('link', { name: 'Todos' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await expect(navigation.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')

  await navigation.getByRole('link', { name: 'Home' }).click()
  await expect(page.getByRole('heading', { name: 'Hello, world' })).toBeVisible()
})

test('a signed-out visitor sees no sidebar', async ({ page }) => {
  await page.goto('/sign-in')

  await expect(page.getByRole('navigation')).toHaveCount(0)
})
