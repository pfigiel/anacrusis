import { expect, test } from '@playwright/test'
import { signUp } from '../support/sign-up'

test('a todo is added, ticked off and deleted, and each change survives a reload', async ({
  page,
}) => {
  const title = 'Water the plants'
  const todo = page.getByRole('listitem').filter({ hasText: title })

  await signUp(page)
  await page.goto('/todos')
  await page.getByLabel('New todo').fill(title)
  await page.getByRole('button', { name: 'Add' }).click()

  await expect(page.getByLabel('New todo')).toHaveValue('')
  await expect(todo.getByRole('checkbox', { name: title })).not.toBeChecked()

  await todo.getByRole('checkbox', { name: title }).click()
  await expect(todo.getByRole('checkbox', { name: title })).toBeChecked()
  await page.reload()
  await expect(todo.getByRole('checkbox', { name: title })).toBeChecked()

  await todo.getByRole('button', { name: 'Delete' }).click()
  await expect(todo).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Todos' })).toBeVisible()
  await expect(todo).toHaveCount(0)
})

test('a todo is seen only by the user who added it', async ({ browser, page }) => {
  await signUp(page)
  await page.goto('/todos')
  await page.getByLabel('New todo').fill('Private errand')
  await page.getByRole('button', { name: 'Add' }).click()
  await expect(page.getByRole('listitem')).toHaveText(/Private errand/)

  const other = await browser.newPage()
  await signUp(other)
  await other.goto('/todos')

  await expect(other.getByRole('heading', { name: 'Todos' })).toBeVisible()
  await expect(other.getByRole('listitem')).toHaveCount(0)
  await other.close()
})
