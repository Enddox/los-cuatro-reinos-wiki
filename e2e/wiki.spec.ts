import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  { id: 'inicio', label: 'Inicio', path: '/' },
  { id: 'criaturas', label: 'Criaturas', path: '/?pagina=criaturas' },
  { id: 'reglas', label: 'Reglas', path: '/?pagina=reglas' },
  { id: 'comercio', label: 'Comercio', path: '/?pagina=comercio' },
  { id: 'equipamiento', label: 'Equipamiento', path: '/?pagina=equipamiento' },
  { id: 'armonia-caos', label: 'Armonía y caos', path: '/?pagina=armonia-caos' },
  { id: 'monstruos', label: 'Monstruos', path: '/?pagina=monstruos' },
  { id: 'ideas', label: 'Ideas', path: '/?pagina=ideas' },
  { id: 'por-aclarar', label: 'Por aclarar', path: '/?pagina=por-aclarar' },
] as const;

function wikiNav(page: Page) {
  return page.getByRole('navigation', { name: 'Páginas de la wiki' });
}

async function goToPage(page: Page, label: string) {
  await wikiNav(page).getByRole('link', { name: label, exact: true }).click();
}

test.describe('Wiki de desarrollo de Los Cuatro Reinos', () => {
  test('portada, índice de secciones y navegación', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle('Wiki de desarrollo · Los Cuatro Reinos');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toContainText('Wiki');
    await expect(h1).toContainText('de Los Cuatro Reinos');

    // Es una wiki de preproducción: sin imágenes y con aviso de estado.
    await expect(page.locator('img')).toHaveCount(0);
    await expect(page.locator('.dev-note')).toContainText('Preproducción · desarrollo no iniciado');
    await expect(page.locator('.featured')).toContainText('Artículo destacado');
    await expect(page.locator('.featured .status-badge')).toHaveText('Idea sin implementar');

    // Índice de secciones.
    const index = page.locator('.index-grid');
    await expect(index.getByRole('link')).toHaveCount(8);
    await expect(index.locator('.index-card__title')).toHaveText([
      'Criaturas',
      'Reglas',
      'Comercio',
      'Equipamiento',
      'Armonía y caos',
      'Monstruos',
      'Ideas',
      'Por aclarar',
    ]);
    await expect(index.locator('.index-card').nth(6)).toContainText('1 hecha · 14 ideas');
    await expect(index.locator('.index-card').nth(7)).toContainText('18 preguntas abiertas');

    // Resumen del tomo: 80 criaturas de dos zonas, 7 afinidades y 198 habilidades.
    const stats = page.locator('.hero__stats');
    await expect(stats).toContainText('80');
    await expect(stats).toContainText('7');
    await expect(stats).toContainText('198');
    await expect(page.locator('.hero__volume')).toHaveText(
      'Criaturas de las zonas volcánica-desértica y ártica',
    );
    await expect(page.locator('.site-footer__counts')).toContainText('80 ideas');
    await expect(page.locator('.site-footer__counts')).toContainText('198 habilidades');

    await expect(wikiNav(page).getByRole('link')).toHaveCount(9);
    await expect(wikiNav(page).getByRole('link', { name: 'Inicio', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );

    // Artículo destacado abierto desde la portada: al cerrar se vuelve a la portada.
    const featured = page.locator('.featured');
    await featured.click();
    const featuredDialog = page.getByRole('dialog', { name: 'Dragón anciano' });
    await expect(featuredDialog).toBeVisible();
    await expect(page).toHaveURL(/pagina=inicio/);
    await expect(page).toHaveURL(/criatura=dragon-anciano/);
    await page.keyboard.press('Escape');
    await expect(featuredDialog).toBeHidden();
    expect(new URL(page.url()).search).toBe('');
    await expect(featured).toBeFocused();

    // Navegación entre páginas con URL e historial.
    await goToPage(page, 'Reglas');
    await expect(page).toHaveURL(/pagina=reglas/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reglas');
    await expect(wikiNav(page).getByRole('link', { name: 'Reglas', exact: true })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await page.locator('.brand').click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('de Los Cuatro Reinos');

    await page.goBack();
    await expect(page).toHaveURL(/pagina=reglas/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reglas');
  });

  test('catálogo de criaturas, estado de idea y categorías', async ({ page }) => {
    await page.goto('/');
    await goToPage(page, 'Criaturas');

    await expect(page).toHaveURL(/pagina=criaturas/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Criaturas');
    await expect(page.getByRole('searchbox', { name: 'Buscar criaturas' })).toBeVisible();

    await expect(page.locator('img')).toHaveCount(0);
    await expect(page.locator('.monster-card')).toHaveCount(80);
    await expect(page.locator('.monster-card .status-badge')).toHaveCount(80);
    await expect(page.locator('.monster-card .status-badge').first()).toHaveText('Idea');

    for (const rank of ['Comunes', 'Raros', 'Épicos', 'Alphas']) {
      await expect(page.getByRole('heading', { level: 3, name: rank, exact: true })).toBeVisible();
    }

    await expect(
      page.getByText('Turnos que tarda una habilidad en volver a estar disponible', { exact: false }),
    ).toBeVisible();

    await expect(page.locator('.filter-deck__status')).toHaveText('80 criaturas de 80');
    await expect(page.getByRole('button', { name: /^Todos/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: /^Todas/ })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('group', { name: 'Filtrar por zona' })).toBeVisible();

    // Toda la tarjeta abre el artículo, también un clic fuera del título.
    const firstCard = page.locator('.monster-card').first();
    await firstCard.evaluate((element) => element.scrollIntoView({ block: 'center' }));
    const box = await firstCard.boundingBox();
    expect(box).not.toBeNull();
    await page.mouse.click(box!.x + box!.width / 2, box!.y + 90);
    const firstDialog = page.getByRole('dialog', { name: 'Gusano de arena' });
    await expect(firstDialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(firstDialog).toBeHidden();

    // Las categorías de la wiki llevan al índice con el filtro ya aplicado.
    const categories = page.locator('.categories');
    await expect(categories.getByRole('heading', { name: 'Categorías' })).toBeVisible();
    await categories.getByRole('link', { name: /Raros/ }).click();
    await expect(page).toHaveURL(/rango=raro/);
    await expect(page).toHaveURL(/pagina=criaturas/);
    await expect(page.locator('.monster-card')).toHaveCount(20);
    await expect(page.getByRole('button', { name: /^Raros/ })).toHaveAttribute('aria-pressed', 'true');

    await categories.getByRole('link', { name: /Fuego/ }).click();
    await expect(page).toHaveURL(/elemento=fuego/);
    await expect(page).not.toHaveURL(/rango=/);
    await expect(page.locator('.monster-card')).toHaveCount(20);

    // La zona ártica se puede filtrar desde las categorías y desde la barra.
    await categories.getByRole('link', { name: /Ártica/ }).click();
    await expect(page).toHaveURL(/zona=artica/);
    await expect(page).not.toHaveURL(/elemento=/);
    await expect(page.locator('.monster-card')).toHaveCount(40);
    const zoneGroup = page.getByRole('group', { name: 'Filtrar por zona' });
    await expect(zoneGroup.getByRole('button', { name: /^Ártica/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await expect(zoneGroup.getByRole('button', { name: /^Ambas zonas/ })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    await expect(page.locator('.monster-card').first().locator('.region-tag')).toHaveText('Ártica');
    await expect(page.locator('.monster-card').first()).toContainText('Lobo ártico gigante');
  });

  test('filtros, búsqueda sin tildes y estado vacío', async ({ page }) => {
    await page.goto('/?pagina=criaturas');

    await page.getByRole('button', { name: /^Raros/ }).click();
    await expect(page.locator('.monster-card')).toHaveCount(20);
    await expect(page).toHaveURL(/rango=raro/);
    await expect(page.getByRole('button', { name: /^Raros/ })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: /^Fuego/ }).click();
    await expect(page.locator('.monster-card')).toHaveCount(4);
    await expect(page.locator('.filter-deck__status')).toHaveText('4 criaturas de 80');
    await expect(page).toHaveURL(/rango=raro/);
    await expect(page).toHaveURL(/elemento=fuego/);
    const fireNames = await page.locator('.monster-card__hit-text').allTextContents();
    expect(fireNames).toEqual(['Dragón joven', 'Wyvern', 'Cría de Cerbero', 'Tortuga volcánica']);

    await page.reload();
    await expect(page.locator('.monster-card')).toHaveCount(4);
    await expect(page.getByRole('button', { name: /^Fuego/ })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('searchbox', { name: 'Buscar criaturas' }).fill('dragon joven');
    await expect(page.locator('.monster-card')).toHaveCount(1);
    await expect(page.locator('.monster-card__hit-text')).toHaveText('Dragón joven');
    await expect(page).toHaveURL(/q=dragon(\+|%20)joven/);

    await page.getByRole('button', { name: 'Limpiar filtros' }).click();
    await expect(page.locator('.monster-card')).toHaveCount(80);
    expect(new URL(page.url()).search).toBe('?pagina=criaturas');

    const search = page.getByRole('searchbox', { name: 'Buscar criaturas' });
    await search.fill('dragon anciano');
    await expect(page.locator('.monster-card')).toHaveCount(2);
    await expect(page.locator('.monster-card__hit-text').first()).toHaveText('Dragón anciano');

    // El estado de desarrollo también se puede buscar.
    await search.fill('idea sin implementar');
    await expect(page.locator('.monster-card')).toHaveCount(80);

    await search.fill('zzzz');
    await expect(page.locator('.monster-card')).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Ninguna criatura coincide' })).toBeVisible();
    await page.getByRole('button', { name: 'veneno', exact: true }).click();
    await expect(page.locator('.monster-card').first()).toBeVisible();
    expect(await page.locator('.monster-card').count()).toBeGreaterThan(0);
    await expect(page).not.toHaveURL(/rango=|elemento=/);

    await search.fill('zzzz');
    await expect(page.getByRole('heading', { name: 'Ninguna criatura coincide' })).toBeVisible();
    await page.locator('.empty-state').getByRole('button', { name: 'Limpiar filtros' }).click();
    await expect(page.locator('.monster-card')).toHaveCount(80);

    await page.getByRole('button', { name: /^Viento/ }).click();
    await expect(page.locator('.monster-card')).toHaveCount(7);
    await expect(page.locator('.monster-card__hit-text')).toHaveText([
      'Ave de cristal',
      'Hipogrifo',
      'Búho estelar',
      'Cría de wyvern de hielo',
      'Hada',
      'Dragón helado',
      'Dragón gélido anciano',
    ]);
    await expect(page.getByRole('button', { name: /^Viento/ })).toHaveAttribute('aria-pressed', 'true');
  });

  test('el artículo usa dialog nativo, devuelve el foco y permite navegar', async ({ page }) => {
    await page.goto('/?pagina=criaturas');

    const opener = page.getByRole('button', { name: 'Dragón anciano, abrir artículo', exact: true });
    await opener.click();

    const dialog = page.getByRole('dialog', { name: 'Dragón anciano' });
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/criatura=dragon-anciano/);
    await expect(dialog.getByRole('heading', { level: 2, name: 'Dragón anciano' })).toBeFocused();
    await expect(dialog.getByText('Artículo 031')).toBeVisible();
    await expect(dialog.getByText('31 de 80', { exact: false })).toBeVisible();

    for (const ability of ['Llamarada final', 'Grito llameante', 'Furia dragón', 'Embestida aérea']) {
      await expect(dialog.getByRole('heading', { level: 4, name: ability })).toBeVisible();
    }
    await expect(dialog.getByText('Cooldown: 2 turnos', { exact: true })).toBeVisible();
    await expect(dialog.locator('.cooldown-pill').first()).toHaveText('Cooldown: 2 turnos');
    await expect(dialog.getByText('Escamas de dragón anciano')).toBeVisible();
    await expect(dialog.locator('img')).toHaveCount(0);
    await expect(dialog.getByText('Datos de campo')).toBeVisible();
    await expect(dialog.getByText('Rasgos', { exact: true })).toBeVisible();
    await expect(dialog.getByText('Artículos relacionados')).toBeVisible();
    await expect(dialog.getByText('Idea sin implementar')).toBeVisible();
    await expect(dialog.getByText('Estado de desarrollo')).toBeVisible();
    await expect(dialog.locator('.status-note')).toContainText('El desarrollo del juego aún no ha comenzado');

    // Al tabular, el foco nunca cae en la página que queda detrás del diálogo.
    // (El diálogo nativo puede dejar que el foco pase a la barra del navegador.)
    for (let index = 0; index < 24; index += 1) {
      await page.keyboard.press('Tab');
      const focusEscapedToPage = await page.evaluate(() => {
        const active = document.activeElement;
        if (!active || active === document.body || active === document.documentElement) {
          return false;
        }
        return !active.closest('dialog[open]');
      });
      expect(focusEscapedToPage).toBe(false);
    }
    await dialog.getByRole('button', { name: 'Cerrar artículo' }).focus();

    // Un vínculo cambia el artículo sin cerrar el diálogo (y con ella su nombre accesible).
    await dialog.getByRole('button', { name: /Dragón joven/ }).click();
    const linkedDialog = page.getByRole('dialog', { name: 'Dragón joven' });
    await expect(linkedDialog).toBeVisible();
    await expect(linkedDialog.getByRole('heading', { level: 2, name: 'Dragón joven' })).toBeFocused();
    await expect(page).toHaveURL(/criatura=dragon-joven/);

    await linkedDialog.getByRole('button', { name: 'Cerrar artículo' }).click();
    await expect(linkedDialog).toBeHidden();
    await expect(page).not.toHaveURL(/criatura=/);
    await expect(page).toHaveURL(/pagina=criaturas/);
    await expect(opener).toBeFocused();

    // Escape cierra y devuelve el foco.
    const momia = page.getByRole('button', { name: 'Momia, abrir artículo', exact: true });
    await momia.click();
    await expect(page.getByRole('dialog', { name: 'Momia' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'Momia' })).toBeHidden();
    await expect(page).not.toHaveURL(/criatura=/);
    await expect(momia).toBeFocused();

    // Clic en el fondo cierra el artículo.
    await momia.click();
    await expect(page.getByRole('dialog', { name: 'Momia' })).toBeVisible();
    await page.mouse.click(16, 450);
    await expect(page.getByRole('dialog', { name: 'Momia' })).toBeHidden();
    await expect(page).not.toHaveURL(/criatura=/);

    // Atrás del navegador también cierra el artículo.
    await momia.click();
    await expect(page.getByRole('dialog', { name: 'Momia' })).toBeVisible();
    await page.goBack();
    await expect(page.getByRole('dialog', { name: 'Momia' })).toBeHidden();
    await expect(page).not.toHaveURL(/criatura=/);
    await expect(momia).toBeFocused();
  });

  test('enlaces profundos, anterior/siguiente y criatura al azar', async ({ page }) => {
    await page.goto('/?q=fuego&rango=alpha&elemento=fuego&criatura=dragon-shaolin');

    const dialog = page.getByRole('dialog', { name: 'Dragón shaolin' });
    await expect(dialog).toBeVisible();
    await expect(page.locator('.monster-card')).toHaveCount(6);
    await expect(dialog.getByText('Alma', { exact: true })).toBeVisible();
    await expect(dialog.getByText('6 de 6', { exact: false })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Criatura anterior en la lista' })).toBeEnabled();
    await expect(dialog.getByRole('button', { name: 'Criatura siguiente en la lista' })).toBeDisabled();

    // Un enlace profundo no tiene una entrada anterior del índice: se cierra sin salir de la página.
    await dialog.getByRole('button', { name: 'Cerrar artículo' }).click();
    await expect(dialog).toBeHidden();
    await expect(page).not.toHaveURL(/criatura=/);
    await expect(page).toHaveURL(/q=fuego/);
    await expect(page).toHaveURL(/pagina=criaturas/);
    await expect(page.locator('.monster-card')).toHaveCount(6);

    // Abrir desde la lista y recorrer con siguiente.
    await page.goto('/?pagina=criaturas&rango=raro');
    await expect(page.locator('.monster-card')).toHaveCount(20);
    await page.getByRole('button', { name: 'Dragón joven, abrir artículo', exact: true }).click();
    const first = page.getByRole('dialog', { name: 'Dragón joven' });
    await expect(first).toBeVisible();
    await expect(first.getByText('1 de 20', { exact: false })).toBeVisible();
    await expect(first.getByRole('button', { name: 'Criatura anterior en la lista' })).toBeDisabled();
    await first.getByRole('button', { name: 'Criatura siguiente en la lista' }).click();

    const second = page.getByRole('dialog', { name: 'Faraón maldito' });
    await expect(second).toBeVisible();
    await expect(second.getByText('Artículo 012')).toBeVisible();
    await expect(second.getByText('2 de 20', { exact: false })).toBeVisible();
    await expect(page).toHaveURL(/criatura=faraon-maldito/);
    await expect(page).toHaveURL(/rango=raro/);
    await page.keyboard.press('Escape');
    await expect(second).toBeHidden();
    await expect(page).toHaveURL(/rango=raro/);
    await expect(page).not.toHaveURL(/criatura=/);

    // Botón aleatorio de la cabecera.
    const randomButton = page.getByRole('button', { name: 'Abrir una criatura al azar' });
    await randomButton.click();
    const randomDialog = page.getByRole('dialog');
    await expect(randomDialog).toBeVisible();
    const randomName = await randomDialog.getByRole('heading', { level: 2 }).textContent();
    await expect(page).toHaveURL(/criatura=/);
    await randomDialog.getByRole('button', { name: 'Cerrar artículo' }).click();
    await expect(randomDialog).toBeHidden();
    await expect(page).not.toHaveURL(/criatura=/);
    await expect(page).toHaveURL(/rango=raro/);
    await expect(randomButton).toBeFocused();
    expect(randomName?.length).toBeGreaterThan(2);

    // El atajo "/" enfoca el buscador.
    await page.keyboard.press('/');
    await expect(page.getByRole('searchbox', { name: 'Buscar criaturas' })).toBeFocused();
  });

  test('reglas, comercio y equipamiento', async ({ page }) => {
    await page.goto('/');

    await goToPage(page, 'Reglas');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reglas');
    await expect(page.getByText('No se puede defender y empujar.')).toBeVisible();
    await expect(page.getByText('El dado se lanza en una zona limpia.')).toBeVisible();
    await expect(
      page.getByText('Solo se puede pedir pociones a aventureros y vendedores una vez por jugada.'),
    ).toBeVisible();
    await expect(page.locator('.rule-list').first().locator('.rule-item')).toHaveCount(3);
    // Las reglas descartadas ya no están entre las vigentes.
    await expect(page.getByText('Solamente se puede revisar una cosa dos veces.')).toHaveCount(0);
    await expect(
      page.getByText('Solamente se puede usar el Abismo una vez cada 10 niveles.'),
    ).toHaveCount(0);
    const discarded = page.locator('.discarded-list');
    await expect(discarded).toContainText('Revisar una cosa dos veces');
    await expect(discarded).toContainText('Usar el Abismo una vez cada 10 niveles');
    await expect(discarded).toContainText('se retira del juego por ahora');
    await expect(discarded).toContainText('Modificador de Intimidación y Carisma al pedir pociones');

    await expect(page.getByRole('heading', { name: 'Cárcel de los magos' })).toBeVisible();
    await expect(
      page.getByText(/ahora puedes lanzarla al enemigo durante tu turno o usarla como contraataque/),
    ).toBeVisible();
    await expect(page.locator('.page-note--team').filter({ hasText: 'cuando alguien te ataca' })).toBeVisible();

    await goToPage(page, 'Comercio');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Comercio');
    await expect(
      page.getByRole('table', { name: 'Objetos y suministros' }).getByRole('row', { name: /Mapa de la zona/ }),
    ).toContainText('1 000 oro');
    await expect(
      page.getByRole('table', { name: 'Gemas' }).getByRole('row', { name: /Diamante/ }),
    ).toContainText('1 700–1 750 oro');
    await expect(
      page.getByRole('table', { name: 'Compra de parcelas' }).getByRole('row', { name: /Tiendas/ }),
    ).toContainText('12 000 oro');
    await expect(
      page.locator('.page-note--info').filter({ hasText: 'reclutar NPC del mundo' }),
    ).toContainText('reserva');

    // El Reino ya no es una parcela: es el título de rey de un reino.
    await expect(page.getByRole('heading', { level: 2, name: 'Reino', exact: true })).toBeVisible();
    await expect(
      page.locator('.fact-box').filter({ hasText: 'El Reino no es una parcela' }),
    ).toContainText('Solo se puede ser rey de un reino al mismo tiempo');
    await expect(page.locator('.income-item')).toHaveCount(2);
    await expect(page.locator('.income-list')).not.toContainText('Reino');
    await expect(page.getByText('50 000 oro por cada turno de juego.')).toBeVisible();
    await expect(
      page.locator('.page-note--clarify').filter({ hasText: 'probabilidades de robo de cada nivel' }),
    ).toBeVisible();
    await expect(
      page.getByRole('table', { name: 'Porcentaje de oro perdido' }).getByRole('row', { name: /Nivel 40–50/ }),
    ).toContainText('50 %');
    await expect(page.locator('.page-note--team')).toContainText('sustituye al 25 % fijo');
    await expect(
      page.locator('.page-note--clarify').filter({ hasText: 'falta concretar a cuál pertenece el nivel exacto' }),
    ).toBeVisible();

    await goToPage(page, 'Equipamiento');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Equipamiento');
    await expect(
      page.getByRole('table', { name: 'Equipamiento' }).getByRole('row', { name: /Legendario/ }),
    ).toContainText('30 000–50 000 oro');
    const armor = page.getByRole('table', { name: 'Armaduras: reducción de daño' });
    await expect(armor.getByRole('row', { name: /Brazaletes/ })).toContainText('7,25–10 %');
    await expect(armor.getByRole('row', { name: /Botas de cuero/ })).toContainText('1–3 %');
    await expect(page.getByText('Cambio propuesto: las armaduras pasan')).toBeVisible();
  });

  test('armonía y caos, monstruos e ideas', async ({ page }) => {
    await page.goto('/');

    await goToPage(page, 'Armonía y caos');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Armonía y caos');
    await expect(page.locator('.item-card')).toHaveCount(8);
    const celestialSword = page.locator('.item-card').filter({ hasText: 'Espada celestial' });
    await expect(celestialSword).toContainText('800 pts');
    await expect(celestialSword).toContainText('Daño 180');
    await expect(celestialSword).toContainText('Doble daño contra seres oscuros');
    const chaosArmor = page.locator('.item-card').filter({ hasText: 'Armadura del caos' });
    await expect(chaosArmor).toContainText('+30 % de daño a compañeros oscuros');
    await expect(page.getByText('Inmunidad a la corrupción', { exact: true })).toBeVisible();
    await expect(
      page.locator('.page-note--clarify').filter({ hasText: 'Los precios figuran en «pts»' }),
    ).toBeVisible();

    await goToPage(page, 'Monstruos');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Monstruos');
    const scaling = page.getByRole('table', { name: 'Escalado por nivel' });
    const epicRow = scaling.getByRole('row', { name: /Épicos/ });
    await expect(epicRow).toContainText('8,5 %');
    await expect(epicRow).toContainText('7 %');
    await expect(epicRow).toContainText('10 500 de vida');
    await expect(scaling.getByRole('row', { name: /Alphas/ })).toContainText('9,3 %');
    await expect(
      page.getByRole('table', { name: 'Dinero por categoría' }).getByRole('row', { name: /Alpha/ }),
    ).toContainText('500–600 oro');
    await expect(page.getByText('5 habilidades en total')).toBeVisible();
    await expect(
      page.getByRole('table', { name: 'XP que sueltan los monstruos' }).getByRole('row', { name: /Legendarios/ }),
    ).toContainText('100–200 de XP');
    await expect(page.locator('.page-note--team').filter({ hasText: 'barra de clase' })).toBeVisible();
    await expect(
      page.locator('.page-note--clarify').filter({ hasText: '100, 150, 200, 250 y 300' }),
    ).toBeVisible();

    await goToPage(page, 'Ideas');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ideas');
    await expect(page.locator('.idea-item')).toHaveCount(15);
    await expect(page.locator('.idea-badge--idea')).toHaveCount(14);
    const doneIdea = page.locator('.idea-item').filter({ hasText: 'Debilidades de cada clase' });
    await expect(doneIdea.locator('.idea-badge')).toHaveText('Hecho');
    await expect(page.locator('.idea-item').filter({ hasText: 'Islas flotantes' })).toContainText(
      'Mario Party',
    );
    await expect(page.getByRole('heading', { name: /Freedom/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /God Hates Us/ })).toBeVisible();
    const vampireSong = page.locator('.music-item').filter({ hasText: 'Clase Vampiro' });
    await expect(vampireSong).toContainText('Welcome to the Family');
    await expect(vampireSong).toContainText('Avenged Sevenfold');
    await expect(page.getByText('El maná se recarga un 50 % cada dos turnos.')).toBeVisible();
  });

  test('página Por aclarar con las preguntas abiertas detalladas', async ({ page }) => {
    await page.goto('/');
    await goToPage(page, 'Por aclarar');

    await expect(page).toHaveURL(/pagina=por-aclarar/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Por aclarar');
    await expect(page.getByText('Estas son las 18 preguntas que siguen abiertas.')).toBeVisible();
    await expect(page.locator('.pending-item')).toHaveCount(18);

    for (const area of [
      'Reglas',
      'Comercio y reino',
      'Equipamiento',
      'Armonía y caos',
      'Monstruos',
      'Bestiario ártico',
      'Gremios',
      'Ideas',
    ]) {
      await expect(page.getByRole('heading', { level: 2, name: area, exact: true })).toBeVisible();
    }

    const titles = page.locator('.pending-item__title h3');
    await expect(titles).toHaveCount(18);
    const titleTexts = await titles.allTextContents();
    expect(titleTexts).toEqual(
      expect.arrayContaining([
        'Tramos de la pérdida de oro al morir',
        'Reino: cómo se obtiene y alcance del 20 %',
        'Armaduras legendarias y acumulación de porcentajes',
        'Moneda de los «pts», mejoras y efectos',
        'Requisitos exactos y habilidades del nivel de clase',
        'Valores base del escalado y legendarios',
        'Afinidades del bestiario ártico',
        'Habilidades sin «Ef», pasivas y términos del bestiario ártico',
        'Botín de Rey draug y rareza de Saliva escarchada',
        'Lista completa de gremios y clases asociadas',
        'Significado de «Hecho» en «Debilidades de cada clase»',
        '«Islas flotantes»: mini mapas y jugabilidad',
        'Qué es «Rango de clases»',
      ]),
    );

    // Cada entrada trae contexto y al menos dos preguntas concretas.
    const questions = page.locator('.pending-item').first().locator('.pending-item__questions li');
    await expect(questions.first()).toContainText('¿');
    expect(await questions.count()).toBeGreaterThanOrEqual(2);

    // Las preguntas del bestiario ártico enlazan con la página Criaturas.
    const arcticGroup = page.locator('.pending-group').filter({ hasText: 'Bestiario ártico' });
    await expect(
      arcticGroup.getByRole('link', { name: 'Ver en Criaturas' }),
    ).toHaveCount(3);

    // El enlace de origen lleva a la página donde vive el dato y Atrás vuelve.
    const firstSource = page.locator('.pending-item').first().getByRole('link', { name: /Ver en Reglas/ });
    await firstSource.click();
    await expect(page).toHaveURL(/pagina=reglas/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reglas');
    await page.goBack();
    await expect(page).toHaveURL(/pagina=por-aclarar/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Por aclarar');
  });

  test('bestiario ártico: zona, debilidades, defensa inicial y pasivas', async ({ page }) => {
    await page.goto('/?pagina=criaturas&zona=artica');

    await expect(page.locator('.monster-card')).toHaveCount(40);
    await expect(page.locator('.filter-deck__status')).toHaveText('40 criaturas de 80');
    const zoneGroup = page.getByRole('group', { name: 'Filtrar por zona' });
    await expect(zoneGroup.getByRole('button', { name: /^Ártica/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    const firstCard = page.locator('.monster-card').first();
    await expect(firstCard).toContainText('Lobo ártico gigante');
    await expect(firstCard.locator('.region-tag')).toHaveText('Ártica');

    // La afinidad Hielo se suma a las seis anteriores.
    await page.getByRole('button', { name: /^Hielo/ }).click();
    await expect(page.locator('.monster-card')).toHaveCount(19);
    await expect(page).toHaveURL(/zona=artica/);
    await expect(page).toHaveURL(/elemento=hielo/);
    await page.getByRole('button', { name: 'Limpiar filtros' }).click();
    await expect(page.locator('.monster-card')).toHaveCount(80);

    const search = page.getByRole('searchbox', { name: 'Buscar criaturas' });

    // Mamut invernal: tabla de defensa inicial por niveles en el margen.
    await search.fill('mamut invernal');
    await expect(page.locator('.monster-card')).toHaveCount(1);
    await page.getByRole('button', { name: /Mamut invernal, abrir artículo/ }).click();
    const mamut = page.getByRole('dialog', { name: 'Mamut invernal' });
    await expect(mamut).toBeVisible();
    await expect(mamut.getByText('Artículo 054')).toBeVisible();
    await expect(mamut.locator('.detail__badges')).toContainText('Zona Ártica');
    await expect(mamut.getByRole('heading', { name: 'Defensa inicial' })).toBeVisible();
    await expect(mamut.locator('.defense-data div')).toHaveCount(5);
    await expect(mamut.locator('.defense-data div').filter({ hasText: 'Nivel 1–10' })).toContainText('5');
    await expect(mamut.locator('.defense-data div').filter({ hasText: 'Nivel 11–20' })).toContainText('15');
    await expect(mamut.locator('.defense-data div').filter({ hasText: 'Nivel 41–50' })).toContainText('50');
    await expect(mamut.locator('.field-data')).toContainText("Cuevas de Olfe'nm");
    await mamut.getByRole('button', { name: 'Cerrar artículo' }).click();

    // Scarlet Prince: una habilidad pasiva sin cooldown y efectos nuevos.
    // La búsqueda también encuentra a Scarlet Queen por compartir el nombre.
    await search.fill('scarlet prince');
    await expect(page.locator('.monster-card')).toHaveCount(2);
    await page.getByRole('button', { name: /^Scarlet Prince, abrir artículo$/ }).click();
    const scarlet = page.getByRole('dialog', { name: 'Scarlet Prince' });
    await expect(scarlet).toBeVisible();
    await expect(scarlet.getByText('Artículo 061')).toBeVisible();
    await expect(scarlet.locator('.cooldown-pill--passive')).toHaveText('Pasiva');
    await expect(scarlet.getByRole('heading', { level: 4, name: 'Instinto arácnido' })).toBeVisible();
    await expect(scarlet.getByText('Cooldown: 4 turnos', { exact: true })).toBeVisible();
    await expect(scarlet.getByText('Hipnosis', { exact: true })).toBeVisible();
    await expect(scarlet.locator('.cooldown-pill--empty')).toHaveCount(0);
    await scarlet.getByRole('button', { name: 'Cerrar artículo' }).click();

    // Imperial de hielo: debilidades, tamaño y una habilidad sin cifra de cooldown.
    await search.fill('imperial de hielo');
    await expect(page.locator('.monster-card')).toHaveCount(1);
    await page.getByRole('button', { name: /Imperial de hielo, abrir artículo/ }).click();
    const imperial = page.getByRole('dialog', { name: 'Imperial de hielo' });
    await expect(imperial).toBeVisible();
    await expect(imperial.getByRole('heading', { name: 'Debilidades' })).toBeVisible();
    await expect(imperial.locator('.weakness-list')).toContainText('Fuego');
    await expect(imperial.locator('.field-data')).toContainText('Unos 40 m de alto');
    await expect(imperial.getByText('Cooldown: sin dato', { exact: true })).toBeVisible();
    await imperial.getByRole('button', { name: 'Cerrar artículo' }).click();

    // Las cifras marcadas como «editable» se conservan tal cual.
    await search.fill('devorador de huesos');
    await page.getByRole('button', { name: /Devorador de huesos, abrir artículo/ }).click();
    const devorador = page.getByRole('dialog', { name: 'Devorador de huesos' });
    await expect(devorador).toBeVisible();
    await expect(devorador.getByText('un 5 % (editable)')).toBeVisible();
    await devorador.getByRole('button', { name: 'Cerrar artículo' }).click();

    // Rey draug no trae botín en el manuscrito.
    await search.fill('rey draug');
    await expect(page.locator('.monster-card')).toHaveCount(1);
    await page.getByRole('button', { name: /Rey draug, abrir artículo/ }).click();
    const rey = page.getByRole('dialog', { name: 'Rey draug' });
    await expect(rey).toBeVisible();
    await expect(rey.getByText('El manuscrito no registra botín para esta criatura.')).toBeVisible();
    await expect(rey.getByText('Cooldown: sin dato', { exact: true })).toHaveCount(2);
    await rey.getByRole('button', { name: 'Cerrar artículo' }).click();

    // Saliva escarchada no trae rareza: se muestra como «Drop».
    await search.fill('bestia invernal');
    await page.getByRole('button', { name: /Bestia invernal, abrir artículo/ }).click();
    const bestia = page.getByRole('dialog', { name: 'Bestia invernal' });
    await expect(bestia).toBeVisible();
    await expect(bestia.locator('.loot-list')).toContainText('Saliva escarchada');
    await expect(bestia.locator('.loot-list .tier-badge')).toHaveText('Drop');
    await bestia.getByRole('button', { name: 'Cerrar artículo' }).click();
  });

  test('sin desbordamiento horizontal en todas las páginas y tamaños', async ({ page }) => {
    test.setTimeout(90_000);

    for (const width of [375, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const item of PAGES) {
        await page.goto(item.path, { waitUntil: 'domcontentloaded' });
        await page.waitForTimeout(70);
        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          innerWidth: window.innerWidth,
        }));
        expect(metrics.scrollWidth, `${item.id} a ${width}px`).toBeLessThanOrEqual(
          metrics.innerWidth + 1,
        );
      }
    }

    // Ficha en móvil: ocupa toda la pantalla y tampoco desborda.
    await page.setViewportSize({ width: 375, height: 844 });
    await page.goto('/?pagina=criaturas');
    await page.getByRole('button', { name: /^Raros/ }).click();
    await page.getByRole('button', { name: 'Dragón joven, abrir artículo', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Dragón joven' });
    await expect(dialog).toBeVisible();
    await page.waitForTimeout(350);
    const box = await dialog.boundingBox();
    expect(box?.x).toBeLessThanOrEqual(1);
    expect(box?.width).toBeGreaterThanOrEqual(374.5);
    const inner = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(inner.scrollWidth).toBeLessThanOrEqual(inner.innerWidth + 1);
    await dialog.getByRole('button', { name: 'Cerrar artículo' }).click();
    await expect(dialog).toBeHidden();
  });

  test('accesibilidad automática en portada, secciones y artículo', async ({ page }) => {
    test.setTimeout(90_000);

    for (const item of PAGES) {
      await page.goto(item.path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations, `Axe en ${item.id}`).toEqual([]);
    }

    await page.goto('/?pagina=criaturas');
    await page.getByRole('button', { name: 'Reina ciempiés, abrir artículo', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'Reina ciempiés' });
    await expect(dialog).toBeVisible();
    const detail = await new AxeBuilder({ page })
      .include('dialog[open]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(detail.violations).toEqual([]);

    // También el artículo ártico con debilidades, defensa inicial y pasivas.
    await page.goto('/?pagina=criaturas&zona=artica&q=mamut%20invernal');
    await page.getByRole('button', { name: /Mamut invernal, abrir artículo/ }).click();
    await expect(page.getByRole('dialog', { name: 'Mamut invernal' })).toBeVisible();
    const arcticDetail = await new AxeBuilder({ page })
      .include('dialog[open]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(arcticDetail.violations).toEqual([]);
  });
});
