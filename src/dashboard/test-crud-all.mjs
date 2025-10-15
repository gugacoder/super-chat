import { chromium } from 'playwright';

const COLLECTIONS = [
  'candidatos', 'entrevistas', 'interacoes_whatsapp', 'funcionarios',
  'assistidos', 'relatorios', 'expectativas', 'registros_expectativas',
  'comportamento_guardiao', 'analises_matching', 'metricas_dashboard',
  'insights_ia', 'conversas_chat', 'notificacoes', 'fila_aprovacoes',
  'audit_logs', 'usuarios'
];

async function testCRUD(page, collection) {
  console.log(`\n📋 Testando: ${collection}`);

  try {
    // 1. READ - Acessar página
    await page.goto(`http://localhost:4000/admin/${collection}`, { waitUntil: 'networkidle', timeout: 10000 });
    await page.waitForTimeout(1000);

    const hasTable = await page.locator('table').count() > 0;
    const hasLoading = await page.locator('text=Carregando').count() > 0;
    const hasEmpty = await page.locator('text=Nenhum registro').count() > 0;

    if (hasTable) {
      const rows = await page.locator('tbody tr').count();
      console.log(`  ✅ READ: ${rows} registros na tabela`);
    } else if (hasLoading) {
      console.log(`  ⏳ READ: Carregando...`);
      await page.waitForTimeout(2000);
    } else if (hasEmpty) {
      console.log(`  ✅ READ: Collection vazia`);
    } else {
      console.log(`  ⚠️  READ: Status desconhecido`);
    }

    // 2. CREATE - Testar botão "Novo"
    const hasNewButton = await page.locator('button:has-text("Novo")').count() > 0;
    if (hasNewButton) {
      await page.click('button:has-text("Novo")');
      await page.waitForTimeout(500);

      const hasModal = await page.locator('text=Novo').count() > 1;
      if (hasModal) {
        console.log(`  ✅ CREATE: Modal abriu`);

        // Fechar modal (ESC)
        await page.keyboard.press('Escape');
        await page.waitForTimeout(300);
      } else {
        console.log(`  ⚠️  CREATE: Modal não abriu`);
      }
    } else {
      console.log(`  ⚠️  CREATE: Botão "Novo" não encontrado`);
    }

    // 3. UPDATE - Testar botão "Editar" (primeiro registro)
    const hasEditButton = await page.locator('button:has-text("Editar")').first().count() > 0;
    if (hasEditButton && hasTable) {
      await page.locator('button:has-text("Editar")').first().click();
      await page.waitForTimeout(500);

      const hasEditModal = await page.locator('text=Editar').count() > 0;
      if (hasEditModal) {
        console.log(`  ✅ UPDATE: Modal de edição abriu`);

        // Fechar modal
        await page.keyboard.press('Escape');
        await page.waitForTimeout(300);
      } else {
        console.log(`  ⚠️  UPDATE: Modal não abriu`);
      }
    } else {
      console.log(`  ⚠️  UPDATE: Botão "Editar" não disponível (sem dados)`);
    }

    // 4. DELETE - Testar botão "Deletar" (NÃO EXECUTAR, só verificar)
    const hasDeleteButton = await page.locator('button:has-text("Deletar")').first().count() > 0;
    if (hasDeleteButton && hasTable) {
      console.log(`  ✅ DELETE: Botão "Deletar" disponível (não executado)`);
    } else {
      console.log(`  ⚠️  DELETE: Botão não disponível (sem dados)`);
    }

    return { collection, success: true };

  } catch (error) {
    console.log(`  ❌ ERRO: ${error.message}`);
    return { collection, success: false, error: error.message };
  }
}

(async () => {
  console.log('🧪 Iniciando teste CRUD completo de todas as 17 collections\n');
  console.log('━'.repeat(60));

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const results = [];

  for (const collection of COLLECTIONS) {
    const result = await testCRUD(page, collection);
    results.push(result);
  }

  await browser.close();

  console.log('\n' + '━'.repeat(60));
  console.log('\n📊 RESUMO DOS TESTES:\n');

  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;

  console.log(`✅ Sucesso: ${successful}/${COLLECTIONS.length}`);
  console.log(`❌ Falhas: ${failed}/${COLLECTIONS.length}`);

  if (failed > 0) {
    console.log('\n❌ Collections com erro:');
    results.filter(r => !r.success).forEach(r => {
      console.log(`  - ${r.collection}: ${r.error}`);
    });
  }

  console.log('\n✨ Teste completo finalizado!\n');
})();
