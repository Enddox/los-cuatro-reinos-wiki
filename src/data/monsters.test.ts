import { describe, expect, it } from 'vitest';
import {
  DROP_TIERS,
  EFFECTS,
  ELEMENTS,
  REGIONS,
  REGION_ORDER,
  RANKS,
  RANK_ORDER,
  STATUSES,
  STATUS_ORDER,
} from './meta';
import { MONSTERS } from './monsters';

describe('catálogo de la wiki', () => {
  it('reúne 80 criaturas, 20 por rango y numeradas del 1 al 10 en cada zona', () => {
    expect(MONSTERS).toHaveLength(80);
    expect(REGION_ORDER).toEqual(['volcanica-desertica', 'artica']);
    for (const rank of RANK_ORDER) {
      const group = MONSTERS.filter((monster) => monster.rank === rank);
      expect(group, RANKS[rank].plural).toHaveLength(20);
      expect(group.map((monster) => monster.number)).toEqual([
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
        1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
      ]);
    }
  });

  it('separa las dos zonas del tomo', () => {
    for (const region of REGION_ORDER) {
      const group = MONSTERS.filter((monster) => monster.region === region);
      expect(group, REGIONS[region].label).toHaveLength(40);
      expect(group.filter((monster) => monster.rank === 'comun')).toHaveLength(10);
      expect(group.filter((monster) => monster.rank === 'raro')).toHaveLength(10);
      expect(group.filter((monster) => monster.rank === 'epico')).toHaveLength(10);
      expect(group.filter((monster) => monster.rank === 'alpha')).toHaveLength(10);
    }
    expect(MONSTERS.slice(0, 40).every((monster) => monster.region === 'volcanica-desertica')).toBe(true);
    expect(MONSTERS.slice(40).every((monster) => monster.region === 'artica')).toBe(true);
  });

  it('mantiene identificadores y nombres únicos', () => {
    const ids = MONSTERS.map((monster) => monster.id);
    const names = MONSTERS.map((monster) => monster.name);
    expect(new Set(ids).size).toBe(80);
    expect(new Set(names).size).toBe(80);
  });

  it('todos los artículos tienen contenido completo y válido', () => {
    for (const monster of MONSTERS) {
      expect(monster.tagline.length, monster.id).toBeGreaterThan(10);
      expect(monster.lore.length, monster.id).toBeGreaterThan(30);
      expect(monster.traits.length, monster.id).toBeGreaterThan(0);
      expect(monster.elements.length, monster.id).toBeGreaterThan(0);
      expect(monster.abilities.length, monster.id).toBeGreaterThan(0);
      expect(REGIONS[monster.region], `${monster.id}: ${monster.region}`).toBeDefined();
      expect(STATUSES[monster.status], `${monster.id}: ${monster.status}`).toBeDefined();

      for (const element of monster.elements) {
        expect(ELEMENTS[element], `${monster.id}: ${element}`).toBeDefined();
      }

      for (const ability of monster.abilities) {
        expect(ability.name.length, monster.id).toBeGreaterThan(1);
        expect(ability.description.length, monster.id).toBeGreaterThan(10);
        expect(
          ability.cooldown === null ||
            (Number.isInteger(ability.cooldown) && ability.cooldown > 0),
          `${monster.id} / ${ability.name}`,
        ).toBe(true);
        if (ability.passive) expect(ability.cooldown, `${monster.id} / ${ability.name}`).toBeNull();
        expect(new Set(ability.effects).size).toBe(ability.effects.length);
        for (const effect of ability.effects) {
          expect(EFFECTS[effect], `${monster.id} / ${ability.name}`).toBeDefined();
        }
      }

      for (const drop of monster.drops) {
        expect(drop.name.length, monster.id).toBeGreaterThan(1);
        expect(DROP_TIERS[drop.tier], `${monster.id} / ${drop.name}`).toBeDefined();
      }

      for (const row of monster.initialDefense ?? []) {
        expect(row.range.length, monster.id).toBeGreaterThan(3);
        expect(row.value.length, monster.id).toBeGreaterThan(0);
      }
    }
  });

  it('marca las 80 criaturas como ideas sin implementar', () => {
    expect(STATUS_ORDER).toEqual(['idea', 'pendiente', 'en-desarrollo', 'implementado']);
    expect(MONSTERS.every((monster) => monster.status === 'idea')).toBe(true);
    expect(STATUSES.idea.longLabel).toBe('Idea sin implementar');
    expect(STATUSES.idea.description).toContain('El desarrollo del juego aún no ha comenzado');
  });

  it('conserva las cifras de los manuscritos: 198 habilidades, 25 cooldowns sin dato y 118 botines', () => {
    const abilities = MONSTERS.flatMap((monster) => monster.abilities);
    const unknownCooldown = abilities.filter(
      (ability) => ability.cooldown === null && !ability.passive,
    );
    const passives = abilities.filter((ability) => ability.passive);
    const drops = MONSTERS.flatMap((monster) => monster.drops);
    const unrankedDrops = drops.filter((drop) => drop.tier === 'drop');
    const withoutDrops = MONSTERS.filter((monster) => monster.drops.length === 0);

    expect(abilities).toHaveLength(198);
    expect(unknownCooldown).toHaveLength(25);
    expect(passives.map((ability) => ability.name)).toEqual([
      'Instinto arácnido',
      'Ultra precisión',
      'Instinto arácnido',
    ]);
    expect(drops).toHaveLength(118);
    expect(unrankedDrops.map((drop) => drop.name)).toEqual([
      'Trozo',
      'Cabeza',
      'Corona del señor del volcán',
      'Saliva escarchada',
    ]);
    expect(withoutDrops.map((monster) => monster.id)).toEqual(['gran-wyvern', 'rey-draug']);
  });

  it('conserva la defensa inicial del mamut invernal', () => {
    const mamut = MONSTERS.find((monster) => monster.id === 'mamut-invernal');
    expect(mamut?.initialDefense).toEqual([
      { range: 'Nivel 1–10', value: '5' },
      { range: 'Nivel 11–20', value: '15' },
      { range: 'Nivel 21–30', value: '25' },
      { range: 'Nivel 31–40', value: '35' },
      { range: 'Nivel 41–50', value: '50' },
    ]);
  });

  it('mantiene los vínculos entre artículos simétricos y sin autorreferencias', () => {
    const byId = new Map(MONSTERS.map((monster) => [monster.id, monster]));
    for (const monster of MONSTERS) {
      for (const relatedId of monster.related) {
        expect(relatedId, monster.id).not.toBe(monster.id);
        const related = byId.get(relatedId);
        expect(related, `${monster.id} → ${relatedId}`).toBeDefined();
        expect(related?.related, `${monster.id} ↔ ${relatedId}`).toContain(monster.id);
      }
    }
  });

  it('no deja errores de transcripción del original en los textos', () => {
    const texts = MONSTERS.flatMap((monster) => [
      monster.name,
      monster.tagline,
      monster.lore,
      ...monster.traits,
      ...(monster.weaknesses ?? []),
      ...monster.abilities.flatMap((ability) => [ability.name, ability.description]),
      ...monster.drops.map((drop) => drop.name),
    ]);
    const joined = texts.join('\n').toLowerCase();
    for (const typo of [
      'sharco',
      'es cabar',
      'escabar',
      'enrrolla',
      'nieblina',
      'levantamieto',
      'gargona',
      'inminente a efectos',
      'quemadura con probabilidad de mareo',
      'cumuflarse',
      'enbestida',
      'electroshokes',
      'doble taji',
      'probocando',
      'materisl',
      'tuenos',
      'c.d.o',
      'cdo',
    ]) {
      expect(joined, typo).not.toContain(typo);
    }
  });
});
