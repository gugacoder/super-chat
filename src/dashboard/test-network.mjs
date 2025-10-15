import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

const requests = [];
const failures = [];

page.on('request', req => requests.push(req.url()));
page.on('requestfailed', req => failures.push({ url: req.url(), error: req.failure().errorText }));
page.on('console', msg => {
  if (msg.type() === 'error') console.log('CONSOLE ERROR:', msg.text());
});

await page.goto('http://localhost:4000/admin/candidatos', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);

console.log('\nREQUESTS FEITAS:');
const apiReqs = requests.filter(url => url.includes('/api/'));
apiReqs.forEach(url => console.log(' -', url));

if (failures.length > 0) {
  console.log('\nREQUESTS COM FALHA:');
  failures.forEach(f => console.log(' -', f.url, ':', f.error));
}

const bodyText = await page.textContent('body');
if (bodyText.includes('Erro')) {
  console.log('\nERRO NA PAGINA:', bodyText.substring(bodyText.indexOf('Erro'), bodyText.indexOf('Erro') + 100));
}

await browser.close();
