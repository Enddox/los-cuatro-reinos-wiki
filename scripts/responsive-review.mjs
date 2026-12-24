import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:5180';
const out = 'screenshots';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();

async function open(path, width, height) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return { context, page };
}

// Portada: índice de secciones y categorías.
{
  const { context, page } = await open('/', 1440, 1200);
  await page.locator('.wiki-index').screenshot({ path: `${out}/d-index.png` });
  await page.locator('.site-footer').screenshot({ path: `${out}/d-footer.png` });
  await page.locator('.hero').screenshot({ path: `${out}/d-hero.png` });
  await context.close();
}

// Criaturas: categorías, guía, filtros, tarjetas y artículo.
{
  const { context, page } = await open('/?pagina=criaturas', 1440, 1200);
  await page.locator('.categories').screenshot({ path: `${out}/d-categories.png` });
  await page.locator('.how-to').screenshot({ path: `${out}/d-how-to.png` });
  await page.locator('.rank-section').first().screenshot({ path: `${out}/d-rank-comun.png` });
  await context.close();
}

// Bestiario ártico: grupo de comunes y artículo con defensa inicial.
{
  const { context, page } = await open('/?pagina=criaturas&zona=artica', 1440, 1200);
  await page.locator('.rank-section').first().screenshot({ path: `${out}/d-rank-comun-artico.png` });
  await context.close();
}
{
  const { context, page } = await open('/?pagina=criaturas&zona=artica&q=mamut%20invernal', 1440, 1200);
  await page.getByRole('button', { name: /Mamut invernal, abrir artículo/ }).click();
  await page.waitForTimeout(450);
  await page.getByRole('dialog', { name: 'Mamut invernal' }).screenshot({ path: `${out}/d-dialog-mamut.png` });
  await context.close();
}

// Ideas y comercio completos en escritorio.
{
  const { context, page } = await open('/?pagina=ideas', 1440, 2400);
  await page.locator('.page').screenshot({ path: `${out}/d-ideas-full.png` });
  await context.close();
}
{
  const { context, page } = await open('/?pagina=comercio', 1440, 2400);
  await page.locator('.page').screenshot({ path: `${out}/d-comercio-full.png` });
  await context.close();
}
{
  const { context, page } = await open('/?pagina=por-aclarar', 1440, 4000);
  await page.locator('.page').screenshot({ path: `${out}/d-por-aclarar-full.png` });
  await context.close();
}

// Móvil: índice, ficha y tablas.
{
  const { context, page } = await open('/', 390, 1600);
  await page.locator('.wiki-index').screenshot({ path: `${out}/m-index.png` });
  await page.locator('.site-footer').screenshot({ path: `${out}/m-footer.png` });
  await context.close();
}
{
  const { context, page } = await open('/?pagina=criaturas', 390, 1600);
  await page.evaluate(() => {
    document.querySelector('.site-header').style.display = 'none';
    document.querySelector('.filter-deck').style.position = 'static';
  });
  await page.locator('.filter-deck').screenshot({ path: `${out}/m-filter-deck.png` });
  await page.locator('.how-to').screenshot({ path: `${out}/m-how-to.png` });
  await context.close();
}
{
  const { context, page } = await open('/?pagina=equipamiento', 390, 1600);
  await page.locator('.data-table--armor').screenshot({ path: `${out}/m-armor-table.png` });
  await context.close();
}
{
  const { context, page } = await open('/?pagina=comercio', 390, 2400);
  await page.locator('.page').screenshot({ path: `${out}/m-comercio-full.png` });
  await context.close();
}

await browser.close();
console.log('Revisión responsive lista.');
