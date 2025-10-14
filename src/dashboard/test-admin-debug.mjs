import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();

// Capture console logs
page.on('console', msg => console.log('CONSOLE:', msg.text()));
page.on('pageerror', err => console.log('PAGE ERROR:', err.message));

console.log('Acessando: http://localhost:4000/admin/candidatos\n');

try {
  await page.goto('http://localhost:4000/admin/candidatos', {
    waitUntil: 'domcontentloaded',
    timeout: 10000
  });

  await page.waitForTimeout(3000); // Wait for React to render

  const content = await page.content();
  console.log('\nHTML length:', content.length);
  
  // Check for React root
  const hasRoot = content.includes('id="root"');
  console.log('Has #root div:', hasRoot);

  // Check for specific text
  const bodyText = await page.locator('body').textContent();
  console.log('\nBody text (first 200 chars):', bodyText.substring(0, 200));

  await page.screenshot({ path: '/tmp/admin-debug.png', fullPage: true });
  console.log('\nScreenshot saved');

} catch (error) {
  console.error('\nERROR:', error.message);
}

await browser.close();
