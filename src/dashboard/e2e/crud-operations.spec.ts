import { test, expect } from '@playwright/test';

/**
 * Testes E2E específicos para operações CRUD
 * Testa CREATE e DELETE que estão reportados como quebrados
 */

test.describe('Admin CRUD - Contratos', () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a collection Contratos
    await page.goto('/admin/contratos');
    await page.waitForLoadState('networkidle');
  });

  test('Deve conseguir criar um novo contrato', async ({ page }) => {
    // 1. Clicar no botão "Novo"
    const novoButton = page.getByRole('button', { name: /Novo/i });
    await expect(novoButton).toBeVisible();
    await novoButton.click();

    // 2. Verificar se modal abriu
    await expect(page.getByRole('heading', { name: /Novo Contratos/i })).toBeVisible();

    // 3. Preencher formulário (encontrar primeiro input visível)
    const inputs = page.locator('input[type="text"], input[type="email"], input[type="tel"]').filter({ hasNot: page.locator('[disabled]') });

    // Preencher primeiro campo com um valor de teste
    const firstInput = inputs.first();
    if (await firstInput.isVisible()) {
      await firstInput.fill('Teste Playwright');
    }

    // 4. Tentar submeter o formulário
    const submitButton = page.getByRole('button', { name: /Salvar|Criar|Enviar/i });

    // Interceptar requisição POST
    const createRequest = page.waitForResponse(response =>
      response.url().includes('/api/collections/contratos') &&
      response.request().method() === 'POST'
    );

    await submitButton.click();

    // 5. Verificar resposta da API
    const response = await createRequest;
    console.log('Status da criação:', response.status());
    console.log('Response body:', await response.text());

    // Verificar se foi criado com sucesso
    expect(response.status()).toBe(201);
  });

  test('Deve conseguir deletar um contrato existente', async ({ page }) => {
    // 1. Esperar tabela carregar
    const table = page.locator('table').first();
    await expect(table).toBeVisible();

    // 2. Contar registros antes
    const rowsBefore = await table.locator('tbody tr').count();
    expect(rowsBefore).toBeGreaterThan(0);

    // 3. Procurar botão de deletar (pode ser ícone de lixeira ou "Delete")
    const deleteButtons = page.getByRole('button').filter({ hasText: /delete|deletar|excluir/i })
      .or(page.locator('button[title*="Deletar"], button[title*="Excluir"]'))
      .or(page.locator('button svg').filter({ has: page.locator('[data-icon="trash"]') }).locator('..'));

    const firstDeleteButton = deleteButtons.first();

    if (await firstDeleteButton.isVisible()) {
      // Interceptar requisição DELETE
      const deleteRequest = page.waitForResponse(response =>
        response.url().match(/\/api\/collections\/contratos\/.+/) &&
        response.request().method() === 'DELETE'
      );

      await firstDeleteButton.click();

      // 4. Confirmar no diálogo (se houver)
      const confirmButton = page.getByRole('button', { name: /Deletar|Confirmar|Sim/i });
      if (await confirmButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        await confirmButton.click();
      }

      // 5. Verificar resposta da API
      const response = await deleteRequest;
      console.log('Status da deleção:', response.status());

      // DELETE deve retornar 204 No Content
      expect(response.status()).toBe(204);

      // 6. Verificar que registro sumiu da tabela
      await page.waitForTimeout(500); // Aguardar atualização
      const rowsAfter = await table.locator('tbody tr').count();
      expect(rowsAfter).toBeLessThan(rowsBefore);
    }
  });

  test('Deve testar endpoint CREATE via API diretamente', async ({ request }) => {
    const response = await request.post('/api/collections/contratos', {
      data: {
        tenant_id: 'cia_cuidadores_jf',
        assistido_id: 'asst_test',
        familia: {
          nome: 'Teste Playwright API',
          telefone: '+5532999999999',
          email: 'teste@playwright.com'
        },
        guardiao_id: 'func_test',
        valor_mensal: 5000,
        data_inicio: '2025-10-15',
        tipo_servico: 'plantao_24h',
        status: 'ativo',
        canal_captacao: 'Teste'
      }
    });

    console.log('Status:', response.status());
    console.log('Body:', await response.text());

    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body).toHaveProperty('_id');
    expect(body.familia.nome).toBe('Teste Playwright API');
  });

  test('Deve testar endpoint DELETE via API diretamente', async ({ request }) => {
    // Primeiro, criar um contrato para deletar
    const createResponse = await request.post('/api/collections/contratos', {
      data: {
        tenant_id: 'cia_cuidadores_jf',
        assistido_id: 'asst_delete_test',
        familia: {
          nome: 'Para Deletar',
          telefone: '+5532999999998',
          email: 'deletar@test.com'
        },
        guardiao_id: 'func_test',
        valor_mensal: 3000,
        data_inicio: '2025-10-15',
        tipo_servico: 'plantao_12h',
        status: 'ativo',
        canal_captacao: 'Teste'
      }
    });

    expect(createResponse.status()).toBe(201);
    const created = await createResponse.json();
    const createdId = created._id;

    console.log('Criado ID:', createdId);

    // Agora deletar
    const deleteResponse = await request.delete(`/api/collections/contratos/${createdId}`);

    console.log('Status DELETE:', deleteResponse.status());
    expect(deleteResponse.status()).toBe(204);

    // Verificar que foi deletado (GET deve retornar 404)
    const getResponse = await request.get(`/api/collections/contratos/${createdId}`);
    expect(getResponse.status()).toBe(404);
  });

  test('Deve verificar se API está respondendo', async ({ request }) => {
    const response = await request.get('/api/health');

    console.log('Health check status:', response.status());
    console.log('Health check body:', await response.text());

    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status).toBe('ok');
    expect(body.collections).toBeGreaterThan(0);
  });
});

test.describe('Admin CRUD - Recebimentos', () => {
  test('Deve criar um recebimento via API', async ({ request }) => {
    const response = await request.post('/api/collections/recebimentos', {
      data: {
        tenant_id: 'cia_cuidadores_jf',
        contrato_id: 'ctr001',
        competencia: '2025-10',
        valor: 5000,
        vencimento: '2025-10-05',
        status: 'pendente',
        dias_atraso: 0
      }
    });

    console.log('CREATE recebimento - Status:', response.status());
    console.log('CREATE recebimento - Body:', await response.text());

    expect(response.status()).toBe(201);
  });
});

test.describe('Admin CRUD - Pagamentos', () => {
  test('Deve criar e deletar um pagamento', async ({ request }) => {
    // CREATE
    const createResponse = await request.post('/api/collections/pagamentos', {
      data: {
        tenant_id: 'cia_cuidadores_jf',
        tipo: 'fornecedor',
        categoria: 'material',
        valor: 1500,
        vencimento: '2025-10-20',
        status: 'pendente',
        competencia: '2025-10',
        descricao: 'Teste Playwright'
      }
    });

    console.log('CREATE pagamento - Status:', createResponse.status());
    expect(createResponse.status()).toBe(201);

    const created = await createResponse.json();
    const id = created._id;

    // DELETE
    const deleteResponse = await request.delete(`/api/collections/pagamentos/${id}`);
    console.log('DELETE pagamento - Status:', deleteResponse.status());
    expect(deleteResponse.status()).toBe(204);
  });
});
