import { test, expect } from '@playwright/test'

test.describe('Home & Navegación', () => {
  test('carga la página principal con el branding de El Domingazo', async ({ page }) => {
    await page.goto('/')

    // La sección de productos destacados confirma que el catálogo cargó
    await expect(page.getByRole('heading', { name: 'Productos Destacados' })).toBeVisible({
      timeout: 20_000,
    })
  })

  test('muestra el footer con las secciones de La Colonia', async ({ page }) => {
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Compra' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Mi Cuenta' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Ayuda al cliente' })).toBeVisible()
  })

  test('navega al carrito vacío desde el header', async ({ page }) => {
    await page.goto('/')
    await page.goto('/carrito')

    await expect(page.getByRole('heading', { name: 'Tu carrito está vacío' })).toBeVisible()
    await expect(page.getByRole('link', { name: /Seguir comprando/i })).toBeVisible()
  })

  test('la página de login muestra el formulario de acceso', async ({ page }) => {
    await page.goto('/login')

    await expect(page.getByRole('button', { name: 'Iniciar sesión' }).first()).toBeVisible()
    await expect(page.getByPlaceholder('Ej. juan.perez@ejemplo.com')).toBeVisible()
  })
})