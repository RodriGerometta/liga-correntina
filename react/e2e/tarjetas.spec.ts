import { expect, test } from '@playwright/test'

test('la portada lista las tarjetas de partidos y muestra el ganador', async ({ page }) => {
  await page.goto('/')

  const tarjetas = page.getByRole('list', { name: 'Partidos' }).getByRole('listitem')
  await expect(tarjetas).toHaveCount(12)

  await expect(page.getByText('Gana Camba Cuá FC')).toBeVisible()
})
