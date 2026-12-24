import { describe, expect, it } from 'vitest';
import {
  ARMOR_REDUCTION,
  BUY_PRICES,
  CHAOS_ITEMS,
  CLASS_LEVEL_ROWS,
  CLASS_LEVEL_SUMMARY,
  CLASS_MUSIC,
  COMBAT_CHANGES,
  DEATH_LOSSES,
  DISCARDED_RULES,
  GAME_IDEAS,
  GEM_SELL_PRICES,
  GENERAL_RULES,
  HARMONY_ITEMS,
  HOUSES_NOTE,
  MONSTER_MONEY,
  MONSTER_SCALING,
  PENDING_COUNT,
  PENDING_GROUPS,
  PLOT_INCOMES,
  PLOT_PRICES,
  REINO_INFO,
  SELL_PRICES,
  SUDDEN_IDEAS,
  WIKI_CONTENT_PAGES,
  WIKI_PAGES,
  getWikiPage,
} from './wiki';

describe('contenido de la wiki de desarrollo', () => {
  it('define las nueve páginas con identificadores y numerales únicos', () => {
    expect(WIKI_PAGES.map((page) => page.id)).toEqual([
      'inicio',
      'criaturas',
      'reglas',
      'comercio',
      'equipamiento',
      'armonia-caos',
      'monstruos',
      'ideas',
      'por-aclarar',
    ]);
    expect(WIKI_CONTENT_PAGES).toHaveLength(8);
    expect(new Set(WIKI_PAGES.map((page) => page.label)).size).toBe(9);
    expect(WIKI_CONTENT_PAGES.map((page) => page.numeral)).toEqual([
      'I',
      'II',
      'III',
      'IV',
      'V',
      'VI',
      'VII',
      'VIII',
    ]);
    expect(WIKI_CONTENT_PAGES.every((page) => page.description.length > 20)).toBe(true);
    expect(getWikiPage('ideas').title).toBe('Ideas');
    expect(getWikiPage('criaturas').meta).toBe('80 ideas · 0 implementadas');
    expect(getWikiPage('por-aclarar').meta).toBe('18 preguntas abiertas');
  });

  it('conserva las tres reglas vigentes y registra las descartadas', () => {
    expect(GENERAL_RULES).toHaveLength(3);
    expect(GENERAL_RULES.map((rule) => rule.text)).toEqual([
      'No se puede defender y empujar.',
      'El dado se lanza en una zona limpia.',
      'Solo se puede pedir pociones a aventureros y vendedores una vez por jugada.',
    ]);
    expect(GENERAL_RULES.every((rule) => rule.note === undefined)).toBe(true);

    expect(DISCARDED_RULES).toHaveLength(3);
    expect(DISCARDED_RULES[0].title).toBe('Revisar una cosa dos veces');
    expect(DISCARDED_RULES[1].title).toContain('Abismo');
    expect(DISCARDED_RULES[1].reason).toContain('se retira del juego por ahora');
    expect(DISCARDED_RULES[2].title).toContain('Intimidación y Carisma');

    expect(COMBAT_CHANGES).toHaveLength(1);
    expect(COMBAT_CHANGES[0].title).toBe('Cárcel de los magos');
    expect(COMBAT_CHANGES[0].text).toContain('contraataque');
    expect(COMBAT_CHANGES[0].text).toContain('rango de la habilidad');
    expect(COMBAT_CHANGES[0].clarification).toContain('cuando alguien te ataca');
  });

  it('recoge los precios de comercio, parcelas, casas, reino y muerte', () => {
    expect(BUY_PRICES.find((row) => row.label === 'Mapa de la zona')?.value).toBe('1 000 oro');
    expect(BUY_PRICES.find((row) => row.label === 'Poción del 50 %')?.value).toBe('4 000 oro cada una');
    expect(BUY_PRICES.find((row) => row.label === 'Plumas de fénix')?.value).toBe('10 000 oro');
    expect(SELL_PRICES.map((row) => row.value)).toEqual(['100–300 oro', '400–600 oro', '600–1 000 oro']);
    expect(GEM_SELL_PRICES.find((row) => row.label === 'Diamante')?.value).toBe('1 700–1 750 oro');
    expect(PLOT_PRICES.map((row) => row.value)).toEqual(['12 000 oro', '15 000 oro', '20 000 oro']);
    expect(PLOT_INCOMES.map((income) => income.name)).toEqual(['Gremios', 'Tiendas']);
    expect(HOUSES_NOTE).toContain('reclutar NPC del mundo');
    expect(HOUSES_NOTE).toContain('reserva');
    expect(REINO_INFO.text).toContain('no es una parcela');
    expect(REINO_INFO.text).toContain('al mismo tiempo');
    expect(REINO_INFO.lines).toEqual([
      '50 000 oro por cada turno de juego.',
      'Un 20 % de cada venta realizada en las tiendas.',
    ]);
    expect(DEATH_LOSSES.map((row) => row.value)).toEqual(['20 %', '25 %', '30 %', '40 %', '50 %']);
  });

  it('recoge el equipamiento, las armaduras y los objetos especiales', () => {
    expect(ARMOR_REDUCTION).toHaveLength(7);
    expect(ARMOR_REDUCTION.find((row) => row.piece === 'Brazaletes')?.epico).toBe('7,25–10 %');
    expect(ARMOR_REDUCTION.find((row) => row.piece === 'Botas de cuero')?.comun).toBe('1–3 %');
    expect(HARMONY_ITEMS).toHaveLength(4);
    expect(CHAOS_ITEMS).toHaveLength(4);
    expect(HARMONY_ITEMS.find((item) => item.id === 'espada-celestial')?.cost).toBe('800 pts');
    expect(CHAOS_ITEMS.find((item) => item.id === 'armadura-caos')?.description).toContain('30 %');
    expect(CHAOS_ITEMS.find((item) => item.id === 'armadura-caos')?.upgrade).toBeUndefined();
  });

  it('recoge el escalado de monstruos y el nivel de clase aclarado', () => {
    expect(MONSTER_SCALING.map((row) => row.category)).toEqual(['Comunes', 'Raros', 'Épicos', 'Alphas']);
    expect(MONSTER_SCALING.find((row) => row.category === 'Épicos')).toEqual({
      category: 'Épicos',
      hp: '8,5 %',
      damage: '7 %',
      cap: '10 500 de vida',
    });
    expect(MONSTER_MONEY.map((row) => row.value)).toEqual([
      '50–100 oro',
      '100–150 oro',
      '350–400 oro',
      '500–600 oro',
    ]);
    expect(CLASS_LEVEL_SUMMARY).toContain('5 habilidades');
    expect(CLASS_LEVEL_SUMMARY).toContain('100 de experiencia');
    expect(CLASS_LEVEL_ROWS.find((row) => row.label === 'Legendarios')?.value).toBe('100–200 de XP');
  });

  it('recoge las 15 ideas del juego con una sola marcada como hecha', () => {
    expect(GAME_IDEAS).toHaveLength(15);
    expect(GAME_IDEAS.filter((idea) => idea.status === 'hecho').map((idea) => idea.title)).toEqual([
      'Debilidades de cada clase',
    ]);
    expect(GAME_IDEAS.find((idea) => idea.number === 12)?.detail).toContain('Mario Party');
    expect(SUDDEN_IDEAS).toHaveLength(3);
    expect(CLASS_MUSIC.map((cue) => cue.song)).toEqual([
      'Freedom',
      'God Hates Us',
      'Welcome to the Family',
    ]);
    expect(CLASS_MUSIC[2].artist).toBe('Avenged Sevenfold');
  });

  it('reúne en «Por aclarar» las preguntas abiertas con contexto y preguntas concretas', () => {
    expect(PENDING_COUNT).toBe(18);
    expect(PENDING_GROUPS.map((group) => group.area)).toEqual([
      'Reglas',
      'Comercio y reino',
      'Equipamiento',
      'Armonía y caos',
      'Monstruos',
      'Bestiario ártico',
      'Gremios',
      'Ideas',
    ]);

    const items = PENDING_GROUPS.flatMap((group) => group.items);
    expect(items).toHaveLength(18);
    expect(new Set(items.map((item) => item.id)).size).toBe(18);
    for (const item of items) {
      expect(item.context.length, item.id).toBeGreaterThan(30);
      expect(item.questions.length, item.id).toBeGreaterThanOrEqual(2);
      expect(item.questions.every((question) => question.endsWith('?'))).toBe(true);
      expect(WIKI_PAGES.some((page) => page.id === item.source)).toBe(true);
    }

    const ids = items.map((item) => item.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'muerte-tramos',
        'reino-acceso',
        'armaduras-legendarias',
        'armonia-moneda',
        'clase-requisitos',
        'escalado-base',
        'artico-afinidades',
        'artico-habilidades-sin-ef',
        'artico-botin',
        'gremios-lista',
        'hecho-significado',
        'islas-flotantes',
        'rango-clases',
      ]),
    );
    // Lo descartado y lo ya aclarado no debe reaparecer como pendiente.
    expect(ids).not.toContain('pociones');
    expect(ids).not.toContain('revisar');
    expect(ids).not.toContain('abismo');
  });
});
