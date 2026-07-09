import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────────────────────
// AULA 01 — o teste de exemplo que já vem pronto com o Playwright.
// A gente NÃO escreveu ele; veio do `npm init playwright@latest`.
// Serve pra você ver o robô funcionando antes de escrever o seu.
// ─────────────────────────────────────────────────────────────

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Espera o título da página conter "Playwright".
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Clica no link "Get started".
  await page.getByRole('link', { name: 'Get started' }).click();

  // Espera aparecer o cabeçalho "Installation".
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
