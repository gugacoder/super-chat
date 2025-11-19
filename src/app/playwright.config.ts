import { defineConfig, devices } from '@playwright/test';

/**
 * Configuração do Playwright para testes E2E
 * Ver https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './e2e',

  /* Timeout por teste */
  timeout: 30 * 1000,

  /* Executar testes em paralelo */
  fullyParallel: true,

  /* Falhar build em CI se você deixou test.only */
  forbidOnly: !!process.env.CI,

  /* Retries em CI */
  retries: process.env.CI ? 2 : 0,

  /* Opt out de parallel tests em CI */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter */
  reporter: 'html',

  /* Configurações compartilhadas para todos os projetos */
  use: {
    /* URL base */
    baseURL: 'http://localhost:5173',

    /* Coletar trace em retry */
    trace: 'on-first-retry',

    /* Screenshot em falha */
    screenshot: 'only-on-failure',
  },

  /* Configure projetos para browsers principais */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Executar dev server antes dos testes */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
