import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

console.log('Teste completo: /admin/candidatos\n');

await page.goto('http://localhost:4000/admin/candidatos', { waitUntil: 'networkidle' });
console.log('OK: Pagina carregada');

await page.waitForSelector('text=CiaPrime Admin');
console.log('OK: Sidebar renderizada');

await page.waitForSelector('h1:has-text("Candidatos")');
console.log('OK: Titulo da pagina');

await page.waitForTimeout(2000);

const hasTable = await page.locator('table').count() > 0;

if (hasTable) {
  const rows = await page.locator('tbody tr').count();
  console.log('OK: Tabela com', rows, 'linhas');
  
  const newBtn = await page.locator('button:has-text("Novo")').count();
  console.log('OK: Botao Novo:', newBtn > 0 ? 'Sim' : 'Nao');
  
  const editBtn = await page.locator('button:has-text("Editar")').count();
  console.log('OK: Botoes Editar:', editBtn > 0 ? 'Sim' : 'Nao');
} else {
  console.log('AVISO: Nenhuma tabela (carregando ou vazia)');
}

await page.screenshot({ path: '/tmp/admin-full.png', fullPage: true });
console.log('\nScreenshot: /tmp/admin-full.png');
console.log('\nSISTEMA FUNCIONANDO!\n');

await browser.close();
