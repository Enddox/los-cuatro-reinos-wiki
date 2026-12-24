import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:5180';
const out = 'screenshots';
await mkdir(out, { recursive: true });

const browser = await chromium.launch();
const errors = [];

async function shot(name, viewport, path = '/', actions, opts = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`[${name}] console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`[${name}] pageerror: ${error.message}`));
  await page.goto(`${base}${path}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (actions) await actions(page);
  await page.waitForTimeout(350);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: opts.fullPage ?? false });
  await context.close();
}

const desktop = { width: 1440, height: 1000 };
const mobile = { width: 390, height: 844 };

await shot('desktop-home-1440', desktop, '/');
await shot('desktop-criaturas-1440', desktop, '/?pagina=criaturas');
await shot('desktop-criaturas-codex-1440', desktop, '/?pagina=criaturas', async (page) => {
  await page.locator('#codice').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 260));
});
await shot('desktop-dialog-1440', desktop, '/?pagina=criaturas', async (page) => {
  await page.getByRole('button', { name: /Dragón anciano, abrir artículo/ }).click();
  await page.waitForTimeout(400);
});
await shot('desktop-filtered-1440', desktop, '/?pagina=criaturas', async (page) => {
  await page.locator('#codice').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: /^Raros/ }).click();
  await page.getByRole('button', { name: /^Fuego/ }).click();
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollBy(0, 260));
});
await shot('desktop-artico-1440', desktop, '/?pagina=criaturas&zona=artica', async (page) => {
  await page.locator('#codice').scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, 260));
  await page.getByRole('button', { name: /^Hielo/ }).click();
  await page.waitForTimeout(300);
  await page.evaluate(() => window.scrollBy(0, 260));
});
await shot('desktop-empty-1440', desktop, '/?pagina=criaturas', async (page) => {
  await page.locator('#codice').scrollIntoViewIfNeeded();
  await page.locator('#buscador').fill('xyzxyz');
  await page.waitForTimeout(400);
  await page.evaluate(() => window.scrollBy(0, 260));
});

for (const [id, file] of [
  ['reglas', 'desktop-reglas-1440'],
  ['comercio', 'desktop-comercio-1440'],
  ['equipamiento', 'desktop-equipamiento-1440'],
  ['armonia-caos', 'desktop-armonia-1440'],
  ['monstruos', 'desktop-monstruos-1440'],
  ['ideas', 'desktop-ideas-1440'],
  ['por-aclarar', 'desktop-por-aclarar-1440'],
]) {
  await shot(file, desktop, `/?pagina=${id}`);
}

await shot('tablet-home-768', { width: 768, height: 1024 }, '/');
await shot('tablet-ideas-768', { width: 768, height: 1024 }, '/?pagina=ideas');
await shot('mobile-home-390', mobile, '/');
await shot('mobile-criaturas-390', mobile, '/?pagina=criaturas');
await shot('mobile-artico-390', mobile, '/?pagina=criaturas&zona=artica');
await shot('mobile-dialog-390', mobile, '/?pagina=criaturas', async (page) => {
  await page.getByRole('button', { name: 'Abrir una criatura al azar' }).first().click();
  await page.waitForTimeout(500);
});
for (const [id, file] of [
  ['reglas', 'mobile-reglas-390'],
  ['comercio', 'mobile-comercio-390'],
  ['equipamiento', 'mobile-equipamiento-390'],
  ['armonia-caos', 'mobile-armonia-390'],
  ['monstruos', 'mobile-monstruos-390'],
  ['ideas', 'mobile-ideas-390'],
  ['por-aclarar', 'mobile-por-aclarar-390'],
]) {
  await shot(file, mobile, `/?pagina=${id}`);
}

await browser.close();
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Capturas listas sin errores de consola.');
}
