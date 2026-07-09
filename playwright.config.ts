import { defineConfig, devices } from '@playwright/test';

/**
 * Configuração do Playwright — curso Avant QA's.
 * Docs: https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  // roda os testes em paralelo dentro de cada arquivo
  fullyParallel: true,
  // falha o build no CI se alguém esquecer um test.only
  forbidOnly: !!process.env.CI,
  // tenta de novo só no CI (flakiness)
  retries: process.env.CI ? 2 : 0,
  // relatório HTML (abra com: npx playwright show-report)
  reporter: 'html',
  use: {
    // a partir da Aula 02 usamos o Avant QA's como sistema sob teste (SUT).
    // Assim você escreve page.goto('/') em vez da URL inteira.
    baseURL: 'https://avantqas.web.app',
    // guarda o "trace" quando um teste falha na primeira tentativa (ótimo pra debugar)
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
