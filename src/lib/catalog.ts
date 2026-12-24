import {
  DROP_TIERS,
  EFFECTS,
  ELEMENTS,
  REGIONS,
  RANKS,
  RANK_ORDER,
  STATUSES,
} from '../data/meta';
import { MONSTERS } from '../data/monsters';
import type {
  ElementId,
  Monster,
  RankId,
  RankMeta,
  RegionId,
} from '../data/types';

export type RankFilter = RankId | 'todos';
export type ElementFilter = ElementId | 'todos';
export type RegionFilter = RegionId | 'todas';

export interface CatalogFilters {
  query: string;
  rank: RankFilter;
  element: ElementFilter;
  region: RegionFilter;
}

export const DEFAULT_FILTERS: CatalogFilters = {
  query: '',
  rank: 'todos',
  element: 'todos',
  region: 'todas',
};

export interface RankGroup {
  rank: RankMeta;
  monsters: Monster[];
}

/** Minúsculas, sin tildes y sin puntuación, para comparar búsquedas. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Texto plano indexable de un artículo. */
export function buildSearchText(monster: Monster): string {
  const parts: string[] = [
    monster.name,
    REGIONS[monster.region].label,
    RANKS[monster.rank].label,
    RANKS[monster.rank].plural,
    STATUSES[monster.status].label,
    STATUSES[monster.status].longLabel,
    monster.tagline,
    monster.lore,
    ...monster.elements.map((id) => ELEMENTS[id].label),
    ...monster.abilities.flatMap((ability) => [
      ability.name,
      ability.description,
      ...ability.effects.map((id) => EFFECTS[id].label),
      ability.cooldown === null ? '' : `cooldown ${ability.cooldown}`,
      ability.passive ? 'pasiva passive' : '',
    ]),
    ...monster.drops.flatMap((drop) => [drop.name, DROP_TIERS[drop.tier].label]),
    monster.size ?? '',
    monster.habitat ?? '',
    ...monster.traits,
    ...(monster.weaknesses ?? []),
    ...(monster.initialDefense ?? []).flatMap((row) => [row.range, row.value]),
  ];
  return normalizeText(parts.join(' '));
}

const SEARCH_INDEX = new Map<string, string>(
  MONSTERS.map((monster) => [monster.id, buildSearchText(monster)]),
);

const CATALOG_NUMBER = new Map<string, number>(
  MONSTERS.map((monster, index) => [monster.id, index + 1]),
);

/** Número de artículo en el tomo completo (1–80), en orden de aparición. */
export function catalogNumber(monster: Monster): number {
  return CATALOG_NUMBER.get(monster.id) ?? 0;
}

function searchableText(monster: Monster): string {
  const cached = SEARCH_INDEX.get(monster.id);
  if (cached !== undefined) return cached;
  const built = buildSearchText(monster);
  SEARCH_INDEX.set(monster.id, built);
  return built;
}

/** Todos los términos deben aparecer; el orden no importa. */
export function matchesQuery(monster: Monster, query: string): boolean {
  const tokens = normalizeText(query).split(' ').filter(Boolean);
  if (tokens.length === 0) return true;
  const haystack = searchableText(monster);
  return tokens.every((token) => haystack.includes(token));
}

export function filterMonsters(
  monsters: Monster[],
  filters: CatalogFilters,
): Monster[] {
  return monsters.filter((monster) => {
    if (filters.rank !== 'todos' && monster.rank !== filters.rank) return false;
    if (filters.element !== 'todos' && !monster.elements.includes(filters.element)) {
      return false;
    }
    if (filters.region !== 'todas' && monster.region !== filters.region) return false;
    return matchesQuery(monster, filters.query);
  });
}

/** Agrupa por rango en orden de la wiki y omite los rangos vacíos. */
export function groupByRank(monsters: Monster[]): RankGroup[] {
  return RANK_ORDER.map((rankId) => ({
    rank: RANKS[rankId],
    monsters: monsters.filter((monster) => monster.rank === rankId),
  })).filter((group) => group.monsters.length > 0);
}

export function countByRank(monsters: Monster[]): Record<RankFilter, number> {
  const counts: Record<RankFilter, number> = {
    todos: monsters.length,
    comun: 0,
    raro: 0,
    epico: 0,
    alpha: 0,
  };
  for (const monster of monsters) counts[monster.rank] += 1;
  return counts;
}

export function countByElement(monsters: Monster[]): Record<ElementFilter, number> {
  const counts: Record<ElementFilter, number> = {
    todos: monsters.length,
    tierra: 0,
    fuego: 0,
    veneno: 0,
    maldicion: 0,
    viento: 0,
    humo: 0,
    hielo: 0,
  };
  for (const monster of monsters) {
    for (const element of monster.elements) counts[element] += 1;
  }
  return counts;
}

export function countByRegion(monsters: Monster[]): Record<RegionFilter, number> {
  const counts: Record<RegionFilter, number> = {
    todas: monsters.length,
    'volcanica-desertica': 0,
    artica: 0,
  };
  for (const monster of monsters) counts[monster.region] += 1;
  return counts;
}

export function getMonsterById(
  monsters: Monster[],
  id: string | null,
): Monster | null {
  if (!id) return null;
  return monsters.find((monster) => monster.id === id) ?? null;
}

export function getRelatedMonsters(
  monster: Monster,
  monsters: Monster[],
): Monster[] {
  return monster.related
    .map((id) => getMonsterById(monsters, id))
    .filter((related): related is Monster => related !== null && related.id !== monster.id);
}

export function hasActiveFilters(filters: CatalogFilters): boolean {
  return (
    filters.query.trim() !== '' ||
    filters.rank !== 'todos' ||
    filters.element !== 'todos' ||
    filters.region !== 'todas'
  );
}
