import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const source = resolve(root, 'docs', 'simple-client-home-services-platform-guide.html');
const output = resolve(root, 'docs', 'Simple-Client-Guide-Home-Services-Platform.pdf');

const browser = await chromium.launch({ headless:true });
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil:'networkidle' });
await page.pdf({
  path:output,
  format:'A4',
  printBackground:true,
  preferCSSPageSize:true,
  displayHeaderFooter:true,
  headerTemplate:'<span></span>',
  footerTemplate:'<div style="font-size:8px;color:#70807a;width:100%;text-align:center">Home Services Platform · Simple Client Guide · <span class="pageNumber"></span></div>',
  margin:{ top:'15mm', right:'15mm', bottom:'17mm', left:'15mm' },
});
console.log(JSON.stringify({ title:await page.title(), sections:await page.locator('section').count(), output }));
await browser.close();
