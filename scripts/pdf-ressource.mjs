// Génère le PDF d'une ressource depuis sa page.
// 1. APERCU=1 npx next build && APERCU=1 npx next start -p 3111
// 2. node scripts/pdf-ressource.mjs "http://localhost:3111/gratuit/<slug>/acces?cle=…" public/ressources/<fichier>.pdf
// Playwright doit être installé sur la machine (il n'est pas dans le projet).
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const { chromium } = createRequire(`${execSync('npm root -g').toString().trim()}/`)('playwright');
const [url, fichier] = process.argv.slice(2);
const navigateur = await chromium.launch();
const page = await navigateur.newPage({ colorScheme: 'light' });
await page.route(/loom\.com|youtube/, (r) => r.abort());
await page.goto(url);
await page.waitForSelector('.bloc-code');
await page.pdf({
  path: fichier, format: 'A4', printBackground: true, tagged: true,
  margin: { top: '18mm', bottom: '18mm', left: '17mm', right: '17mm' },
  displayHeaderFooter: true, headerTemplate: '<span></span>',
  footerTemplate: '<div style="width:100%;font:9px sans-serif;color:#777;text-align:center">Julien Massey · julienmassey.com · <span class="pageNumber"></span>/<span class="totalPages"></span></div>',
});
await navigateur.close();
