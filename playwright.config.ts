import { defineConfig, devices } from '@playwright/test'

// Testy end-to-end na buildzie produkcyjnym (`next start`), bo tylko on wysyła
// nagłówki bezpieczeństwa z CSP. PW_CHROMIUM pozwala wskazać własną przeglądarkę.
const port = Number(process.env.PORT ?? 3210)
const executablePath = process.env.PW_CHROMIUM || undefined

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'off',
    launchOptions: { executablePath },
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], launchOptions: { executablePath } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], launchOptions: { executablePath } } },
  ],
  webServer: {
    command: `npx next start -p ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
})
