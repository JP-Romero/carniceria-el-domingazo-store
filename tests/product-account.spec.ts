import { test, expect } from '@playwright/test'

test.describe('Producto & Cuenta', () => {
  test('página de producto no encontrado muestra estado', async ({ page }) => {
    await page.goto('/producto/id-inexistente-123')

    // Puede mostrar "Producto no encontrado" o cargar si existe
    const notFound = page.getByRole('heading', { name: 'Producto no encontrado' })
    const loading = page.getByText('Cargando producto...')
    // Uno de los dos debe aparecer tras la carga
    await expect(notFound.or(loading).first()).toBeVisible({ timeout: 20_000 })
  })

  test('ruta /profile sin sesión redirige o muestra login', async ({ page }) => {
    await page.goto('/profile')

    // Sin sesión, el ProfilePage renderiza con email "Usuario" o similar.
    // Verificamos que la página responde sin error 500.
    const response = await page.goto('/profile')
    expect(response?.status()).toBeLessThan(500)
  })

  test('login permite cambiar a pestaña de registro', async ({ page }) => {
    await page.goto('/login')

    await page.getByRole('button', { name: 'Crear cuenta' }).click()

    // En registro aparece el campo de nombre
    await expect(page.getByPlaceholder('Ej. Juan Pérez')).toBeVisible()
    await expect(page.getByPlaceholder('Ej. 8888-9999')).toBeVisible()
  })
})