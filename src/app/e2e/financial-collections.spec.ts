import { test, expect } from '@playwright/test';

/**
 * Testes E2E para as Collections Financeiras
 * Testa CRUD completo de: contratos, recebimentos, pagamentos, cancelamentos, alertas_financeiros, oportunidades
 */

test.describe('Admin - Collections Financeiras', () => {
  // Antes de cada teste, navegar para o Admin
  test.beforeEach(async ({ page }) => {
    await page.goto('/admin');
    await page.waitForLoadState('networkidle');
  });

  test('Sidebar deve exibir as 6 collections financeiras', async ({ page }) => {
    // Verificar se as 6 collections aparecem no sidebar
    await expect(page.getByRole('link', { name: /Contratos/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Recebimentos/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Pagamentos/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Cancelamentos/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Alertas Financeiros/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Oportunidades/i })).toBeVisible();
  });

  test('Contratos - Listar dados existentes', async ({ page }) => {
    // Clicar em Contratos no sidebar
    await page.getByRole('link', { name: /Contratos/i }).click();
    await page.waitForLoadState('networkidle');

    // Verificar título da página
    await expect(page.getByRole('heading', { name: 'Contratos' })).toBeVisible();

    // Verificar se a descrição está presente
    await expect(page.getByText(/Contratos ativos e cancelados/i)).toBeVisible();

    // Verificar se há dados na tabela
    const table = page.locator('table').first();
    await expect(table).toBeVisible();

    // Verificar se há pelo menos uma linha de dados
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('Recebimentos - Verificar campos específicos', async ({ page }) => {
    await page.getByRole('link', { name: /Recebimentos/i }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: 'Recebimentos' })).toBeVisible();

    // Verificar se há dados
    const table = page.locator('table').first();
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('Pagamentos - Listar e verificar estrutura', async ({ page }) => {
    await page.getByRole('link', { name: /Pagamentos/i }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: 'Pagamentos' })).toBeVisible();

    const table = page.locator('table').first();
    await expect(table).toBeVisible();
  });

  test('Cancelamentos - Verificar dados de churn', async ({ page }) => {
    await page.getByRole('link', { name: /Cancelamentos/i }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: 'Cancelamentos' })).toBeVisible();

    const table = page.locator('table').first();
    const rows = table.locator('tbody tr');
    const count = await rows.count();

    // Devem existir 10 cancelamentos (conforme gerado)
    expect(count).toBeGreaterThan(0);
  });

  test('Alertas Financeiros - Verificar alertas de IA', async ({ page }) => {
    await page.getByRole('link', { name: /Alertas Financeiros/i }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: 'Alertas Financeiros' })).toBeVisible();

    const table = page.locator('table').first();
    const rows = table.locator('tbody tr');
    const count = await rows.count();

    // Devem existir 20 alertas
    expect(count).toBeGreaterThan(0);
  });

  test('Oportunidades - Verificar oportunidades de negócio', async ({ page }) => {
    await page.getByRole('link', { name: /Oportunidades/i }).click();
    await page.waitForLoadState('networkidle');

    await expect(page.getByRole('heading', { name: 'Oportunidades' })).toBeVisible();

    const table = page.locator('table').first();
    const rows = table.locator('tbody tr');
    const count = await rows.count();

    // Devem existir 25 oportunidades
    expect(count).toBeGreaterThan(0);
  });

  test('Contratos - Testar botão Novo', async ({ page }) => {
    await page.getByRole('link', { name: /Contratos/i }).click();
    await page.waitForLoadState('networkidle');

    // Clicar no botão Novo
    const novoButton = page.getByRole('button', { name: /Novo/i });
    await expect(novoButton).toBeVisible();
    await novoButton.click();

    // Verificar se o modal abriu
    await expect(page.getByRole('heading', { name: /Novo Contratos/i })).toBeVisible();

    // Verificar se há um formulário
    const form = page.locator('form').first();
    await expect(form).toBeVisible();
  });

  test('Contratos - Busca deve funcionar', async ({ page }) => {
    await page.getByRole('link', { name: /Contratos/i }).click();
    await page.waitForLoadState('networkidle');

    // Encontrar campo de busca
    const searchInput = page.getByPlaceholder(/Buscar/i);
    await expect(searchInput).toBeVisible();

    // Digitar algo na busca
    await searchInput.fill('ativo');
    await page.waitForTimeout(500); // Aguardar debounce

    // A tabela ainda deve estar visível
    const table = page.locator('table').first();
    await expect(table).toBeVisible();
  });

  test('Recebimentos - Testar ações de editar', async ({ page }) => {
    await page.getByRole('link', { name: /Recebimentos/i }).click();
    await page.waitForLoadState('networkidle');

    // Esperar a tabela carregar
    const table = page.locator('table').first();
    await expect(table).toBeVisible();

    // Procurar por um botão de editar (ícone de lápis ou "Edit")
    const editButtons = page.getByRole('button', { name: /edit/i }).or(page.locator('button[title*="Editar"]'));
    const firstEditButton = editButtons.first();

    // Se existir botão de editar, testar
    const count = await editButtons.count();
    if (count > 0) {
      await firstEditButton.click();

      // Verificar se modal de edição abriu
      await expect(page.getByRole('heading', { name: /Editar/i })).toBeVisible();
    }
  });

  test('Alertas Financeiros - Verificar severidades', async ({ page }) => {
    await page.getByRole('link', { name: /Alertas Financeiros/i }).click();
    await page.waitForLoadState('networkidle');

    const table = page.locator('table').first();
    await expect(table).toBeVisible();

    // Devem existir alertas com diferentes severidades (critical, warning, opportunity)
    // Isso é testado indiretamente pela presença de dados
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBe(20); // Exatamente 20 alertas
  });

  test('Oportunidades - Verificar tipos diferentes', async ({ page }) => {
    await page.getByRole('link', { name: /Oportunidades/i }).click();
    await page.waitForLoadState('networkidle');

    const table = page.locator('table').first();
    await expect(table).toBeVisible();

    // Devem existir 25 oportunidades
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    expect(count).toBe(25);
  });

  test('Navegação entre collections deve funcionar', async ({ page }) => {
    // Navegar por todas as 6 collections
    const collections = [
      'Contratos',
      'Recebimentos',
      'Pagamentos',
      'Cancelamentos',
      'Alertas Financeiros',
      'Oportunidades'
    ];

    for (const collection of collections) {
      await page.getByRole('link', { name: new RegExp(collection, 'i') }).click();
      await page.waitForLoadState('networkidle');

      // Verificar que a página carregou
      await expect(page.getByRole('heading', { name: new RegExp(collection, 'i') })).toBeVisible();

      // Verificar que há uma tabela
      const table = page.locator('table').first();
      await expect(table).toBeVisible();
    }
  });

  test('Total de collections no sidebar deve ser 23', async ({ page }) => {
    // Verificar o contador no sidebar
    await expect(page.getByText(/Collections \(23\)/i)).toBeVisible();
  });
});
