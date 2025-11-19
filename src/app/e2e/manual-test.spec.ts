import { test, expect } from '@playwright/test';

/**
 * Teste MANUAL - Abre o navegador e interage com a interface real
 * Para ver os erros que o usuário está vendo
 */

test.describe('Manual Test - Ver Erros Reais', () => {
  test('Abrir Admin e tentar criar/deletar um contrato', async ({ page }) => {
    // Capturar erros de console
    const consoleErrors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(`[CONSOLE ERROR] ${msg.text()}`);
      }
    });

    // Capturar erros de rede
    const networkErrors: any[] = [];
    page.on('response', response => {
      if (response.status() >= 400) {
        networkErrors.push({
          url: response.url(),
          status: response.status(),
          statusText: response.statusText(),
        });
      }
    });

    // Capturar requisições
    const requests: any[] = [];
    page.on('request', request => {
      if (request.url().includes('/api/')) {
        requests.push({
          method: request.method(),
          url: request.url(),
        });
      }
    });

    console.log('\n🌐 Navegando para /admin...');
    await page.goto('/admin', { waitUntil: 'networkidle' });

    console.log('\n✅ Página carregada');
    console.log('URL atual:', page.url());

    // Esperar sidebar carregar
    await page.waitForSelector('text=Collections', { timeout: 5000 });

    // Clicar em Contratos
    console.log('\n📋 Clicando em "Contratos"...');
    const contratosLink = page.getByText('Contratos').first();
    await contratosLink.click();
    await page.waitForLoadState('networkidle');

    console.log('✅ Collection Contratos aberta');
    console.log('URL atual:', page.url());

    // Esperar tabela carregar
    console.log('\n⏳ Aguardando tabela carregar...');
    await page.waitForSelector('table', { timeout: 10000 });

    // Verificar se há dados
    const rows = await page.locator('tbody tr').count();
    console.log(`✅ Tabela carregada com ${rows} registros`);

    // ========================================================================
    // TENTAR CRIAR
    // ========================================================================
    console.log('\n🆕 Tentando CRIAR um novo contrato...');

    const novoButton = page.getByRole('button', { name: /Novo/i });
    await novoButton.click();
    await page.waitForTimeout(1000);

    console.log('✅ Modal "Novo" aberto');

    // Verificar se modal está visível
    const modalVisible = await page.getByRole('heading', { name: /Novo/i }).isVisible();
    console.log('Modal visível:', modalVisible);

    // Tentar preencher primeiro campo
    const inputs = page.locator('input[type="text"]').first();
    if (await inputs.isVisible()) {
      await inputs.fill('Teste Playwright Manual');
      console.log('✅ Campo preenchido');
    }

    // Procurar botão de salvar
    const saveButton = page.getByRole('button', { name: /Salvar|Criar/i });

    console.log('\n🔄 Submetendo formulário...');
    console.log('Aguardando requisição POST...');

    // Clicar e aguardar resposta
    await saveButton.click();
    await page.waitForTimeout(2000);

    // ========================================================================
    // MOSTRAR ERROS
    // ========================================================================
    console.log('\n' + '='.repeat(70));
    console.log('📊 RELATÓRIO DE ERROS');
    console.log('='.repeat(70));

    if (requests.length > 0) {
      console.log('\n📤 REQUISIÇÕES FEITAS:');
      requests.forEach(req => {
        console.log(`   ${req.method} ${req.url}`);
      });
    } else {
      console.log('\n⚠️  NENHUMA REQUISIÇÃO FEITA - API pode não estar rodando!');
    }

    if (networkErrors.length > 0) {
      console.log('\n❌ ERROS DE REDE:');
      networkErrors.forEach(err => {
        console.log(`   [${err.status}] ${err.url}`);
        console.log(`   Status: ${err.statusText}`);
      });
    } else {
      console.log('\n✅ Nenhum erro de rede');
    }

    if (consoleErrors.length > 0) {
      console.log('\n❌ ERROS DE CONSOLE:');
      consoleErrors.forEach(err => {
        console.log(`   ${err}`);
      });
    } else {
      console.log('\n✅ Nenhum erro de console');
    }

    // Tirar screenshot
    await page.screenshot({ path: '.tmp/erro-criar.png', fullPage: true });
    console.log('\n📸 Screenshot salvo em: .tmp/erro-criar.png');

    // ========================================================================
    // TENTAR DELETAR
    // ========================================================================
    console.log('\n🗑️  Tentando DELETAR um contrato...');

    // Fechar modal se ainda estiver aberto
    const closeButton = page.getByRole('button', { name: /Fechar|Cancelar/i }).first();
    if (await closeButton.isVisible({ timeout: 1000 }).catch(() => false)) {
      await closeButton.click();
      await page.waitForTimeout(500);
    }

    // Procurar botão de deletar na primeira linha
    const tableRow = page.locator('tbody tr').first();
    const deleteButton = tableRow.getByRole('button').filter({ hasText: /delete|deletar/i }).first();

    if (await deleteButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      console.log('✅ Botão deletar encontrado');
      await deleteButton.click();
      await page.waitForTimeout(1000);

      // Confirmar se aparecer diálogo
      const confirmButton = page.getByRole('button', { name: /Deletar|Confirmar/i });
      if (await confirmButton.isVisible({ timeout: 2000 }).catch(() => false)) {
        console.log('✅ Diálogo de confirmação apareceu');
        await confirmButton.click();
        await page.waitForTimeout(2000);
      }

      // Tirar screenshot do resultado
      await page.screenshot({ path: '.tmp/erro-deletar.png', fullPage: true });
      console.log('📸 Screenshot salvo em: .tmp/erro-deletar.png');
    } else {
      console.log('⚠️  Botão deletar não encontrado');
    }

    // Mostrar erros finais
    console.log('\n' + '='.repeat(70));
    console.log('📊 ERROS APÓS DELETAR');
    console.log('='.repeat(70));

    if (networkErrors.length > 0) {
      console.log('\n❌ TOTAL DE ERROS DE REDE:', networkErrors.length);
      networkErrors.forEach(err => {
        console.log(`   [${err.status}] ${err.url}`);
      });
    }

    if (consoleErrors.length > 0) {
      console.log('\n❌ TOTAL DE ERROS DE CONSOLE:', consoleErrors.length);
      consoleErrors.forEach(err => {
        console.log(`   ${err}`);
      });
    }

    console.log('\n' + '='.repeat(70));
    console.log('🏁 Teste Manual Concluído');
    console.log('='.repeat(70) + '\n');

    // Pausar para você ver o navegador
    await page.waitForTimeout(3000);
  });
});
