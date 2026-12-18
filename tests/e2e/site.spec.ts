import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const pages = [
  { path: '/', lang: 'pl', other: 'en' },
  { path: '/en', lang: 'en', other: 'pl' },
] as const

// Czeka, aż testy uruchamiane w przeglądarce odwiedzającego skończą wszystkie cztery etapy.
async function selfTestDone(page: Page) {
  await expect(page.locator('.strip-stage[data-status="passed"]')).toHaveCount(4, { timeout: 15_000 })
}

for (const { path, lang, other } of pages) {
  test.describe(`strona ${path}`, () => {
    test('renderuje się z poprawnym językiem i odnośnikami hreflang', async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      await expect(page.locator('html')).toHaveAttribute('lang', lang)
      await expect(page.locator('h1')).toHaveText(/Łukasz\s+Janicki/)
      await expect(page.locator(`link[rel="alternate"][hreflang="${other}"]`)).toHaveCount(1)
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    })

    test('nie ma ING w metadanych ani w danych strukturalnych', async ({ page }) => {
      await page.goto(path)
      const description = await page.locator('meta[name="description"]').getAttribute('content')
      expect(description).not.toMatch(/\bING\b/)
      await expect(page).not.toHaveTitle(/\bING\b/)
      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents()
      expect(jsonLd.length).toBeGreaterThan(0)
      for (const block of jsonLd) {
        expect(() => JSON.parse(block)).not.toThrow()
        expect(block).not.toMatch(/\bING\b/)
      }
    })

    test('testy w przeglądarce przechodzą wszystkie etapy', async ({ page }) => {
      await page.goto(path)
      await selfTestDone(page)
      await expect(page.locator('.strip-stage[data-status="failed"]')).toHaveCount(0)
    })

    test('nie ma błędów w konsoli', async ({ page }) => {
      const errors: string[] = []
      page.on('console', m => m.type() === 'error' && errors.push(m.text()))
      page.on('pageerror', e => errors.push(String(e)))
      await page.goto(path)
      await selfTestDone(page)
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
      await page.waitForTimeout(300)
      expect(errors).toEqual([])
    })

    test('nie ma poważnych problemów z dostępnością', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto(path)
      await selfTestDone(page)
      const { violations } = await new AxeBuilder({ page }).analyze()
      const serious = violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
      expect(serious.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(', ')}`)).toEqual([])
    })
  })
}

test('filtr projektów pokazuje tylko wybrany język', async ({ page }) => {
  await page.goto('/')
  const chip = page.locator('.filters .chip').filter({ hasText: 'Kotlin' })
  const count = Number(await chip.locator('.chip-count').textContent())
  await chip.click()
  await expect(chip).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.rest-item')).toHaveCount(count)
  await page.locator('.filters .chip').first().click()
  await expect(page.locator('.rest-item')).toHaveCount(14)
})

test('menu na telefonie otwiera się i zamyka', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'menu jest zwinięte tylko na wąskim ekranie')
  await page.goto('/')
  const toggle = page.locator('.nav-toggle')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#nav-list a').first()).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test('nieistniejący adres zwraca 404', async ({ page }) => {
  const response = await page.goto('/tej-strony-nie-ma')
  expect(response?.status()).toBe(404)
  await expect(page.locator('h1')).toBeVisible()
})

test('odpowiedź ma nagłówki bezpieczeństwa', async ({ request }) => {
  const response = await request.get('/')
  const h = response.headers()
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'")
  expect(h['content-security-policy']).toContain("object-src 'none'")
  expect(h['x-frame-options']).toBe('DENY')
  expect(h['x-content-type-options']).toBe('nosniff')
  expect(h['strict-transport-security']).toContain('max-age=')
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin')
  expect(h['x-powered-by']).toBeUndefined()
})

test('sitemap i robots wskazują obie wersje językowe', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('https://lukaszjanicki.dev/')
  expect(sitemap).toContain('https://lukaszjanicki.dev/en')
  const robots = await (await request.get('/robots.txt')).text()
  expect(robots).toContain('Sitemap: https://lukaszjanicki.dev/sitemap.xml')
})
