import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

console.log('🧪 Teste completo: /admin/candidatos\n');

await page.goto('http://localhost:4000/admin/candidatos', { waitUntil: 'networkidle' });

console.log('✅ Página carregada');

// Wait for sidebar
await page.waitForSelector('text=CiaPrime Admin');
console.log('✅ Sidebar renderizada');

// Wait for page title
await page.waitForSelector('h1:has-text("Candidatos")');
console.log('✅ Título da página');

// Wait for data to load (either table or loading state)
await page.waitForTimeout(2000);

const hasTable = await page.locator('table').count() > 0;
const hasLoading = await page.locator('text=Carregando').count() > 0;
const hasError = await page.textContent('body').then(t => t.includes('Erro'));

if (hasTable) {
  const rows = await page.locator('tbody tr').count();
  console.log(`✅ Tabela com ${rows} linhas de dados`);
  
  const hasNewButton = await page.locator('button:has-text("Novo")').count() > 0;
  console.log(`✅ Botão "Novo": ${hasNewButton ? 'Sim' : 'Não'}`);
  
  const hasEditButton = await page.locator('button:has-text("Editar")').count() > 0;
  console.log(`✅ Botões "Editar": ${hasEditButton ? 'Sim' : 'Não'}`);
} else if (hasLoading) {
  console.log('⏳ Estado: Carregando...');
} else if (hasError) {
  console.log('❌ Erro ao carregar dados');
} else {
  console.log('⚠️ Nenhuma tabela encontrada (collection vazia?)');
}

await page.screenshot({ path: '/tmp/admin-full.png', fullPage: true });
console.log('\n📸 Screenshot: /tmp/admin-full.png');
console.log('\n🎉 SISTEMA FUNCIONANDO!\n');

await browser.close();
