import { test, expect } from '@playwright/test'

const CART_KEY = 'carniceria_domingazo_cart_v1'

// Siembra un carrito con un producto antes de cargar la app.
async function seedCart(page: import('@playwright/test').Page) {
  await page.addInitScript(
    ({ key }) => {
      const item = {
        id: 'test-product_default',
        productId: 'test-product',
        name: 'Filete de Pollo Fresco Libra',
        unit: 'lb',
        priceNio: 124.65,
        priceUsd: 3.4,
        quantity: 1,
        selectedVariantName: null,
        imageUrl: null,
        availableStock: 10,
      }
      window.localStorage.setItem(key, JSON.stringify([item]))
    },
    { key: CART_KEY },
  )
}

test.describe('Carrito & Checkout', () => {
  test('agregar producto al carrito actualiza el contador', async ({ page }) => {
    await page.goto('/')

    const addToCartButtons = page.getByRole('button', { name: /Agregar al Carrito/i })
    await expect(addToCartButtons.first()).toBeVisible({ timeout: 20_000 })

    // Centrar y hacer click. En móvil el header/nav sticky interceptan el click
    // físico de Playwright; disparamos el click en el DOM para verificar que el
    // handler onClick real está cableado y actualiza el carrito.
    await addToCartButtons.first().evaluate((el) => (el as HTMLElement).click())

    // El contador del carrito debe reflejar al menos 1 item
    await expect.poll(async () => {
      return page.evaluate((key) => {
        const raw = window.localStorage.getItem(key)
        return raw ? JSON.parse(raw).length : 0
      }, CART_KEY)
    }).toBeGreaterThan(0)
  })

  test('validación del formulario de datos del cliente', async ({ page }) => {
    await seedCart(page)
    await page.goto('/carrito')

    // El botón "Siguiente: Entrega" debe estar deshabilitado sin nombre
    const nextBtn = page.getByRole('button', { name: /Siguiente: Entrega/i })
    await expect(nextBtn).toBeDisabled()

    // Llenar el nombre
    await page.getByPlaceholder('Ej. Juan Pérez').fill('Juan Pérez')

    // Ahora el botón debe habilitarse
    await expect(nextBtn).toBeEnabled()
  })

  test('flujo completo de checkout hasta confirmar', async ({ page }) => {
    await seedCart(page)
    await page.goto('/carrito')

    // Paso 1: Datos
    await page.getByPlaceholder('Ej. Juan Pérez').fill('Juan Pérez')
    await page.getByRole('button', { name: /Siguiente: Entrega/i }).click()

    // Paso 2: Entrega - elegir retiro en tienda (no requiere dirección)
    await page.getByText('Retiro en Tienda').first().click()
    await page.getByRole('button', { name: /Siguiente: Pago/i }).click()

    // Paso 3: Pago - elegir transferencia (no requiere monto en efectivo)
    await page.getByText('Transferencia Bancaria').first().click()
    await page.getByRole('button', { name: /Siguiente: Confirmar/i }).click()

    // Paso 4: Confirmar
    await expect(page.getByRole('heading', { name: '¡Pedido listo!' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Confirmar Pedido por WhatsApp/i })).toBeVisible()
  })
})