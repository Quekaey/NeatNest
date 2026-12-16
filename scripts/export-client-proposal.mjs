import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const source = resolve(root, 'docs', 'client-home-services-marketplace-proposal.html');
const output = resolve(root, 'docs', 'Client-Home-Services-Marketplace-Development-and-Business-Proposal.pdf');

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' });
await page.pdf({
  path: output,
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: '<div style="font-size:8px;color:#70807a;width:100%;text-align:center">Home Services Marketplace Proposal · <span class="pageNumber"></span></div>',
  margin: { top:'14mm', right:'14mm', bottom:'16mm', left:'14mm' },
});
console.log(JSON.stringify({ title: await page.title(), sections: await page.locator('section').count(), output }));
await browser.close();
