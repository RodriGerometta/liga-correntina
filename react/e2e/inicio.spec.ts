import { expect, test } from '@playwright/test'

test('la portada muestra los 8 equipos', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('list', { name: 'Equipos' }).getByRole('listitem')).toHaveCount(8)
})
