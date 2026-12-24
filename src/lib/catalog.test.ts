import { describe, expect, it } from 'vitest';
import { MONSTERS } from '../data/monsters';
import {
  buildSearchText,
  countByElement,
  countByRank,
  countByRegion,
  DEFAULT_FILTERS,
  filterMonsters,
  getMonsterById,
  getRelatedMonsters,
  groupByRank,
  hasActiveFilters,
  matchesQuery,
  normalizeText,
} from './catalog';
import {
  buildCodexSearch,
  EMPTY_URL_STATE,
  pageHref,
  parseCodexParams,
} from './urlState';

describe('búsqueda y filtros', () => {
  it('normaliza mayúsculas, tildes y signos', () => {
    expect(normalizeText('Dragón   Joven ¡Fuego! ')).toBe('dragon joven fuego');
    expect(normalizeText('Maldición')).toBe('maldicion');
    expect(normalizeText('¿Quién?')).toBe('quien');
    expect(normalizeText('   ')).toBe('');
  });

  it('indexa nombre, rango, zona, afinidades, habilidades, botín e historia', () => {
    const dragon = getMonsterById(MONSTERS, 'dragon-anciano');
    expect(dragon).not.toBeNull();
    const index = buildSearchText(dragon!);
    for (const term of ['dragon anciano', 'alpha', 'fuego', 'volcanica desertica', 'llamarada final', 'cooldown 4', 'volcanes', 'idea sin implementar']) {
      expect(index, term).toContain(term);
    }

    const mamut = getMonsterById(MONSTERS, 'mamut-invernal');
    expect(mamut).not.toBeNull();
    const mamutIndex = buildSearchText(mamut!);
    for (const term of ['mamut invernal', 'artica', 'hielo', 'coraza petrea', 'cooldown 3', 'nivel 11 20', '15']) {
      expect(mamutIndex, term).toContain(term);
    }
  });

  it('indexa debilidades y habilidades pasivas del bestiario ártico', () => {
    const draug = getMonsterById(MONSTERS, 'draug');
    expect(buildSearchText(draug!)).toContain('magia de luz');

    const arana = getMonsterById(MONSTERS, 'scarlet-prince');
    expect(buildSearchText(arana!)).toContain('pasiva');
    expect(buildSearchText(arana!)).not.toContain('congelacion');
  });

  it('encuentra criaturas sin depender de tildes ni del orden de las palabras', () => {
    const ids = (query: string) => filterMonsters(MONSTERS, { ...DEFAULT_FILTERS, query }).map((m) => m.id);
    expect(ids('dragon anciano')).toContain('dragon-anciano');
    expect(ids('anciano dragon')).toContain('dragon-anciano');
    expect(ids('DRAGON')).toEqual(expect.arrayContaining(['dragon-joven', 'dragon-adulto', 'dragon-anciano', 'dragon-rocoso', 'dragon-shaolin']));
    expect(ids('bola de fuego')).toContain('dragon-joven');
    expect(ids('dragón veneno')).not.toContain('dragon-joven');
    expect(ids('dragón veneno')).toEqual(['wyvern', 'gran-wyvern']);
    expect(ids('palabra que no existe')).toEqual([]);
    expect(ids('   ')).toHaveLength(80);
    expect(ids('idea sin implementar')).toHaveLength(80);
    expect(ids('lobo artico')).toEqual(['lobo-artico-gigante']);
    expect(ids('artica')).toHaveLength(40);
    expect(ids('congelacion')).toEqual(
      expect.arrayContaining(['caballero-gelido', 'cataleia', 'dragon-gelido-anciano']),
    );
  });

  it('combina rango, elemento, zona y búsqueda', () => {
    const alphaFuego = filterMonsters(MONSTERS, {
      ...DEFAULT_FILTERS,
      rank: 'alpha',
      element: 'fuego',
    });
    expect(alphaFuego.map((m) => m.id)).toEqual([
      'dragon-anciano',
      'diosa-de-la-lava',
      'senor-del-volcan',
      'verdugo-del-infierno',
      'reina-ciempies',
      'dragon-shaolin',
    ]);

    const rarosTierra = filterMonsters(MONSTERS, {
      ...DEFAULT_FILTERS,
      query: 'arena',
      rank: 'raro',
      element: 'tierra',
    });
    expect(rarosTierra.map((m) => m.id)).toEqual(['ciempies-de-arena', 'devorador-arenoso']);

    expect(filterMonsters(MONSTERS, { ...DEFAULT_FILTERS, query: 'sin coincidencias', rank: 'comun', element: 'viento' })).toEqual([]);

    const soloArtica = filterMonsters(MONSTERS, { ...DEFAULT_FILTERS, region: 'artica' });
    expect(soloArtica).toHaveLength(40);
    expect(soloArtica.every((m) => m.region === 'artica')).toBe(true);

    const hieloArtico = filterMonsters(MONSTERS, {
      ...DEFAULT_FILTERS,
      region: 'artica',
      element: 'hielo',
      rank: 'alpha',
    });
    expect(hieloArtico.map((m) => m.id)).toEqual([
      'cataleia',
      'caballero-artico',
      'guardian-ancestral',
      'dragon-gelido-anciano',
      'imperial-de-hielo',
      'yeti',
      'guerrero-antiguo',
    ]);
  });

  it('agrupa por rango en orden de la wiki y omite grupos vacíos', () => {
    const groups = groupByRank(MONSTERS);
    expect(groups.map((group) => group.rank.id)).toEqual(['comun', 'raro', 'epico', 'alpha']);
    expect(groups.every((group) => group.monsters.length === 20)).toBe(true);
    expect(groups[0].monsters.slice(0, 10).every((m) => m.region === 'volcanica-desertica')).toBe(true);
    expect(groups[0].monsters.slice(10).every((m) => m.region === 'artica')).toBe(true);

    const onlyAlpha = groupByRank(filterMonsters(MONSTERS, { ...DEFAULT_FILTERS, rank: 'alpha' }));
    expect(onlyAlpha).toHaveLength(1);
    expect(onlyAlpha[0].rank.id).toBe('alpha');
  });

  it('cuenta por rango, por elemento y por zona', () => {
    expect(countByRank(MONSTERS)).toEqual({ todos: 80, comun: 20, raro: 20, epico: 20, alpha: 20 });
    const elements = countByElement(MONSTERS);
    expect(elements.todos).toBe(80);
    expect(elements.viento).toBe(7);
    expect(elements.humo).toBe(1);
    expect(elements.maldicion).toBe(16);
    expect(elements.veneno).toBe(17);
    expect(elements.tierra).toBe(33);
    expect(elements.fuego).toBe(20);
    expect(elements.hielo).toBe(19);
    expect(countByRegion(MONSTERS)).toEqual({
      todas: 80,
      'volcanica-desertica': 40,
      artica: 40,
    });
  });

  it('resuelve vínculos y detecta filtros activos', () => {
    const devorador = getMonsterById(MONSTERS, 'devorador-arenoso')!;
    expect(getRelatedMonsters(devorador, MONSTERS).map((m) => m.id)).toEqual(['deidad-de-la-arena']);
    expect(getMonsterById(MONSTERS, 'no-existe')).toBeNull();
    expect(getRelatedMonsters(getMonsterById(MONSTERS, 'gusano-de-arena')!, MONSTERS)).toEqual([]);

    const cataleia = getMonsterById(MONSTERS, 'cataleia')!;
    expect(getRelatedMonsters(cataleia, MONSTERS).map((m) => m.id)).toEqual(['diente-de-sable']);

    expect(hasActiveFilters(DEFAULT_FILTERS)).toBe(false);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, query: 'fuego' })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, rank: 'raro' })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, element: 'humo' })).toBe(true);
    expect(hasActiveFilters({ ...DEFAULT_FILTERS, region: 'artica' })).toBe(true);
  });

  it('matchesQuery acepta consultas vacías o con signos', () => {
    const momia = getMonsterById(MONSTERS, 'momia')!;
    expect(matchesQuery(momia, '')).toBe(true);
    expect(matchesQuery(momia, '¿maldición?')).toBe(true);
    expect(matchesQuery(momia, 'fuego')).toBe(false);
  });
});

describe('estado en la URL', () => {
  it('lee y escribe páginas y parámetros del índice', () => {
    expect(parseCodexParams('')).toEqual(EMPTY_URL_STATE);
    expect(parseCodexParams('?pagina=reglas')).toEqual({ ...EMPTY_URL_STATE, page: 'reglas' });
    expect(parseCodexParams('?pagina=ideas')).toEqual({ ...EMPTY_URL_STATE, page: 'ideas' });

    // Los enlaces antiguos sin «pagina» que traen filtros o una criatura
    // siguen perteneciendo al índice de criaturas.
    expect(parseCodexParams('?q=drag%C3%B3n&rango=raro&elemento=fuego&criatura=wyvern')).toEqual({
      page: 'criaturas',
      query: 'dragón',
      rank: 'raro',
      element: 'fuego',
      region: 'todas',
      monsterId: 'wyvern',
    });
    expect(
      buildCodexSearch({
        page: 'criaturas',
        query: 'dragón',
        rank: 'raro',
        element: 'fuego',
        region: 'todas',
        monsterId: 'wyvern',
      }),
    ).toBe('?pagina=criaturas&q=drag%C3%B3n&rango=raro&elemento=fuego&criatura=wyvern');
  });

  it('guarda y valida la zona del bestiario', () => {
    expect(parseCodexParams('?pagina=criaturas&zona=artica')).toEqual({
      ...EMPTY_URL_STATE,
      page: 'criaturas',
      region: 'artica',
    });
    expect(buildCodexSearch({ ...EMPTY_URL_STATE, page: 'criaturas', region: 'artica' })).toBe(
      '?pagina=criaturas&zona=artica',
    );
    expect(parseCodexParams('?zona=artica&criatura=cataleia')).toEqual({
      ...EMPTY_URL_STATE,
      page: 'criaturas',
      region: 'artica',
      monsterId: 'cataleia',
    });
    // Un valor de zona desconocido se descarta.
    expect(parseCodexParams('?zona=desierto&rango=raro')).toEqual({
      ...EMPTY_URL_STATE,
      page: 'criaturas',
      rank: 'raro',
    });
  });

  it('conserva la portada cuando un artículo se abre desde ella', () => {
    const state = { ...EMPTY_URL_STATE, monsterId: 'dragon-anciano' };
    expect(buildCodexSearch(state)).toBe('?pagina=inicio&criatura=dragon-anciano');
    expect(parseCodexParams('?pagina=inicio&criatura=dragon-anciano')).toEqual(state);
    expect(buildCodexSearch({ ...EMPTY_URL_STATE, monsterId: 'cataleia' })).toBe(
      '?pagina=inicio&criatura=cataleia',
    );
  });

  it('descarta valores inválidos y omite los predeterminados', () => {
    expect(parseCodexParams('?rango=legendario&elemento=agua&criatura=inexistente')).toEqual({
      ...EMPTY_URL_STATE,
      page: 'criaturas',
    });
    expect(parseCodexParams('?pagina=inventada')).toEqual(EMPTY_URL_STATE);
    expect(buildCodexSearch(EMPTY_URL_STATE)).toBe('');
    expect(buildCodexSearch({ ...EMPTY_URL_STATE, page: 'criaturas', rank: 'alpha' })).toBe(
      '?pagina=criaturas&rango=alpha',
    );
    expect(buildCodexSearch({ ...EMPTY_URL_STATE, page: 'comercio' })).toBe('?pagina=comercio');
    expect(pageHref('inicio')).toBe('./');
    expect(pageHref('armonia-caos')).toBe('?pagina=armonia-caos');
  });

  it('recorta consultas desmesuradas', () => {
    const state = parseCodexParams(`?q=${'a'.repeat(300)}`);
    expect(state.query).toHaveLength(80);
    expect(state.page).toBe('criaturas');
  });
});
