import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

console.log('Testando: http://localhost:4000/admin/candidatos\n');

try {
  const response = await page.goto('http://localhost:4000/admin/candidatos', {
    waitUntil: 'networkidle',
    timeout: 15000
  });

  console.log('Status HTTP:', response.status());
  console.log('URL:', page.url());

  await page.waitForSelector('text=CiaPrime Admin', { timeout: 5000 });
  console.log('OK: Encontrou "CiaPrime Admin"');

  await page.waitForSelector('text=Candidatos', { timeout: 5000 });
  console.log('OK: Encontrou "Candidatos"');

  const hasTable = await page.locator('table').count() > 0;
  if (hasTable) {
    const rows = await page.locator('tbody tr').count();
    console.log('OK: Tabela com', rows, 'linhas');
  }

  await page.screenshot({ path: '/tmp/admin-screenshot.png', fullPage: true });
  console.log('\nSCREENSHOT: /tmp/admin-screenshot.png');
  console.log('\nTESTE PASSOU!\n');

} catch (error) {
  console.error('ERRO:', error.message);
  await page.screenshot({ path: '/tmp/admin-error.png', fullPage: true });
}

await browser.close();
