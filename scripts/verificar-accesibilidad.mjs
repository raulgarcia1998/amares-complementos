// Escanea con axe-core las violaciones de accesibilidad de la página
// ya construida y servida (por ejemplo con "npm run preview"), en
// desktop y en móvil. Sale con código 1 si encuentra alguna.
//
// "playwright" y "@axe-core/playwright" NO son dependencias del
// proyecto a propósito: Playwright descarga un navegador Chromium
// (~100 MB) en su postinstall, lo que ralentizaría cada instalación
// en Vercel para una herramienta que solo hace falta en CI. Instálalas
// antes de ejecutar este script:
//
//   npm install --no-save playwright @axe-core/playwright
//   npx playwright install --with-deps chromium
//   URL_BASE=http://localhost:4173 node scripts/verificar-accesibilidad.mjs

import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const URL_BASE = process.env.URL_BASE ?? 'http://localhost:4173/';

const VIEWPORTS = [
  { nombre: 'desktop', width: 1440, height: 900 },
  { nombre: 'móvil', width: 390, height: 844 },
];

const browser = await chromium.launch();
let totalViolaciones = 0;

for (const { nombre, width, height } of VIEWPORTS) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(URL_BASE, { waitUntil: 'networkidle' });
  await page.waitForTimeout(400);

  const resultados = await new AxeBuilder({ page }).analyze();
  totalViolaciones += resultados.violations.length;

  console.log(`\n${nombre} — violaciones: ${resultados.violations.length}`);
  for (const v of resultados.violations) {
    console.log(`  [${v.impact}] ${v.id}: ${v.description}`);
    for (const nodo of v.nodes) {
      console.log(`    -> ${nodo.target.join(' ')}`);
    }
  }

  await context.close();
}

await browser.close();

if (totalViolaciones > 0) {
  console.error(`\n✗ ${totalViolaciones} violación(es) de accesibilidad encontradas.`);
  process.exit(1);
}

console.log('\n✓ Sin violaciones de accesibilidad.');
