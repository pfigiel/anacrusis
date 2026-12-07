import { expect, test } from '@playwright/test'

test('a todo is added, ticked off and deleted, and each change survives a reload', async ({
  page,
}) => {
  // The e2e database lives as long as its container, so the title tells this run's todo apart.
  const title = `Water the plants ${Date.now()}`
  const todo = page.getByRole('listitem').filter({ hasText: title })

  await page.goto('/')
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
