import { test, expect } from '@playwright/test';

// ─────────────────────────────────────────────────────────────
// AULA 02 — nosso primeiro teste do ZERO: o robô faz login sozinho.
//
// O trio de todo teste:  ACHAR → AGIR → CONFERIR.
//
// ⚠️ Troque pelo e-mail e senha de uma CONTA DE TESTE sua.
//    Deixar senha no código é temporário (só pra aprender). Numa aula
//    futura a gente esconde isso em variáveis de ambiente (.env).
// ─────────────────────────────────────────────────────────────

test('login com credenciais válidas', async ({ page }) => {
  // vai pra home (a baseURL está no playwright.config.ts)
  await page.goto('/');

  // ACHAR + AGIR: acha os campos pela etiqueta e preenche
  await page.getByLabel('Email').fill('seu-email@teste.com');
  await page.getByLabel('Senha').fill('sua-senha');

  // clica no botão pelo papel (role) + nome — o jeito mais robusto
  await page.getByRole('button', { name: 'Entrar' }).click();

  // CONFERIR: o botão "Sair" só aparece logado → prova que entramos.
  // O expect espera ele aparecer sozinho (auto-wait).
  await expect(page.getByRole('button', { name: 'Sair' })).toBeVisible();
});
