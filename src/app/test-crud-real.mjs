import { chromium } from 'playwright';

/**
 * Teste CRUD REAL com execução completa
 * Testa CREATE, READ, UPDATE, DELETE na collection 'candidatos'
 */

async function testCRUDReal() {
  console.log('🧪 TESTE CRUD REAL - Candidatos\n');
  console.log('━'.repeat(60));

  const browser = await chromium.launch({
    headless: true, // Headless mode (sem GUI)
    slowMo: 100 // Slow down para capturar erros
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  // Interceptar requests para debug
  page.on('response', async (response) => {
    const url = response.url();
    if (url.includes('/api/query') || url.includes('/api/collections/candidatos')) {
      const status = response.status();
      const method = response.request().method();
      const shortUrl = url.includes('/api/query') ? '/api/query' : url.split('?')[0];
      console.log(`  📡 ${method} ${shortUrl} → ${status}`);

      if (status >= 400) {
        try {
          const body = await response.text();
          console.log(`  ❌ Erro: ${body.substring(0, 200)}`);
        } catch (e) {
          console.log(`  ❌ Erro ao ler response body`);
        }
      }
    }
  });

  page.on('console', msg => {
    const text = msg.text();
    if (text.includes('Error') || text.includes('Failed')) {
      console.log(`  🖥️  Console: ${text}`);
    }
  });

  try {
    // 1. NAVEGAR para página de candidatos
    console.log('\n1️⃣ READ - Acessando /admin/candidatos...');
    await page.goto('http://localhost:4000/admin/candidatos', {
      waitUntil: 'networkidle',
      timeout: 15000
    });

    await page.waitForTimeout(2000);

    const hasTable = await page.locator('table').count() > 0;
    const initialRows = hasTable ? await page.locator('tbody tr').count() : 0;
    console.log(`  ✅ READ: Página carregada - ${initialRows} registros`);

    // 2. CREATE - Criar novo candidato
    console.log('\n2️⃣ CREATE - Criando novo candidato...');

    await page.click('button:has-text("Novo")');
    await page.waitForTimeout(500);

    console.log('  📝 Preenchendo formulário...');

    // Preencher campos do form
    await page.fill('input[name="nome"]', 'Teste Playwright');
    await page.fill('input[name="email"]', 'teste@playwright.com');
    await page.fill('input[name="telefone"]', '(32) 99999-9999');

    await page.waitForTimeout(500);

    console.log('  💾 Salvando...');

    // Clicar em Salvar e aguardar resposta
    const createResponsePromise = page.waitForResponse(
      response => response.url().includes('/api/query') && response.request().method() === 'POST',
      { timeout: 10000 }
    );

    await page.click('button:has-text("Salvar")');

    try {
      const createResponse = await createResponsePromise;
      const status = createResponse.status();

      if (status === 200 || status === 201) {
        console.log(`  ✅ CREATE: Sucesso (${status})`);
        const body = await createResponse.json();
        console.log(`  📋 ID criado: ${body._id || body.id || 'N/A'}`);
      } else {
        console.log(`  ❌ CREATE: Falhou (${status})`);
        const errorBody = await createResponse.text();
        console.log(`  📋 Erro: ${errorBody}`);
      }
    } catch (error) {
      console.log(`  ❌ CREATE: Timeout ou erro - ${error.message}`);
    }

    await page.waitForTimeout(2000);

    // Verificar se registro foi criado na tabela
    const newRows = hasTable ? await page.locator('tbody tr').count() : 0;
    if (newRows > initialRows) {
      console.log(`  ✅ Novo registro apareceu na tabela (${initialRows} → ${newRows})`);
    } else {
      console.log(`  ⚠️  Registro não apareceu na tabela (${initialRows} → ${newRows})`);
    }

    // 3. UPDATE - Editar o registro recém-criado
    console.log('\n3️⃣ UPDATE - Editando registro...');

    if (newRows > 0) {
      await page.locator('button:has-text("Editar")').first().click();
      await page.waitForTimeout(500);

      console.log('  ✏️  Modificando nome...');

      // Limpar e preencher novo nome
      await page.fill('input[name="nome"]', 'Teste Playwright EDITADO');

      await page.waitForTimeout(500);

      console.log('  💾 Salvando edição...');

      const updateResponsePromise = page.waitForResponse(
        response => response.url().includes('/api/query') && response.request().method() === 'POST',
        { timeout: 10000 }
      );

      await page.click('button:has-text("Salvar")');

      try {
        const updateResponse = await updateResponsePromise;
        const status = updateResponse.status();

        if (status === 200) {
          console.log(`  ✅ UPDATE: Sucesso (${status})`);
        } else {
          console.log(`  ❌ UPDATE: Falhou (${status})`);
          const errorBody = await updateResponse.text();
          console.log(`  📋 Erro: ${errorBody}`);
        }
      } catch (error) {
        console.log(`  ❌ UPDATE: Timeout ou erro - ${error.message}`);
      }

      await page.waitForTimeout(2000);

      // Verificar se nome foi atualizado na tabela
      const hasEditedName = await page.locator('text=EDITADO').count() > 0;
      if (hasEditedName) {
        console.log(`  ✅ Nome atualizado na tabela`);
      } else {
        console.log(`  ⚠️  Nome não atualizado na tabela`);
      }
    } else {
      console.log(`  ⚠️  UPDATE: Pulado (sem registros)`);
    }

    // 4. DELETE - Deletar o registro
    console.log('\n4️⃣ DELETE - Deletando registro...');

    if (newRows > 0) {
      await page.locator('button:has-text("Deletar")').first().click();
      await page.waitForTimeout(500);

      console.log('  🗑️  Confirmando deleção...');

      const deleteResponsePromise = page.waitForResponse(
        response => response.url().includes('/api/query') && response.request().method() === 'POST',
        { timeout: 10000 }
      );

      await page.click('button:has-text("Deletar")');

      try {
        const deleteResponse = await deleteResponsePromise;
        const status = deleteResponse.status();

        if (status === 200 || status === 204) {
          console.log(`  ✅ DELETE: Sucesso (${status})`);
        } else {
          console.log(`  ❌ DELETE: Falhou (${status})`);
          const errorBody = await deleteResponse.text();
          console.log(`  📋 Erro: ${errorBody}`);
        }
      } catch (error) {
        console.log(`  ❌ DELETE: Timeout ou erro - ${error.message}`);
      }

      await page.waitForTimeout(2000);

      // Verificar se registro foi removido
      const finalRows = await page.locator('tbody tr').count();
      if (finalRows < newRows) {
        console.log(`  ✅ Registro removido da tabela (${newRows} → ${finalRows})`);
      } else {
        console.log(`  ⚠️  Registro não removido (${newRows} → ${finalRows})`);
      }
    } else {
      console.log(`  ⚠️  DELETE: Pulado (sem registros)`);
    }

    console.log('\n' + '━'.repeat(60));
    console.log('✨ Teste completo finalizado!\n');

  } catch (error) {
    console.log(`\n❌ ERRO CRÍTICO: ${error.message}`);
    console.log(error.stack);
  } finally {
    await browser.close();
  }
}

// Executar teste
testCRUDReal();
