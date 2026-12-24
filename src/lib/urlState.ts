import { useCallback, useEffect, useRef, useState } from 'react';
import { ELEMENTS, REGION_ORDER, RANK_ORDER } from '../data/meta';
import { MONSTERS } from '../data/monsters';
import type { ElementId, RankId, RegionId } from '../data/types';
import { WIKI_PAGES, type PageId } from '../data/wiki';
import {
  getMonsterById,
  type ElementFilter,
  type RankFilter,
  type RegionFilter,
} from './catalog';

export interface CodexUrlState {
  page: PageId;
  query: string;
  rank: RankFilter;
  element: ElementFilter;
  region: RegionFilter;
  monsterId: string | null;
}

export const EMPTY_URL_STATE: CodexUrlState = {
  page: 'inicio',
  query: '',
  rank: 'todos',
  element: 'todos',
  region: 'todas',
  monsterId: null,
};

const PARAM = {
  page: 'pagina',
  query: 'q',
  rank: 'rango',
  element: 'elemento',
  region: 'zona',
  monster: 'criatura',
} as const;

const MAX_QUERY_LENGTH = 80;
const PAGE_IDS = new Set<PageId>(WIKI_PAGES.map((page) => page.id));

function isPageId(value: string | null): value is PageId {
  return value !== null && PAGE_IDS.has(value as PageId);
}

/** URL real de una página de la wiki (para enlaces y para abrir en otra pestaña). */
export function pageHref(page: PageId): string {
  return page === 'inicio' ? './' : `?${PARAM.page}=${page}`;
}

export function parseCodexParams(search: string): CodexUrlState {
  const params = new URLSearchParams(search);

  // Los enlaces antiguos sin «pagina» que traen filtros o una criatura
  // pertenecen al índice de criaturas.
  const rawPage = params.get(PARAM.page);
  const hasCreatureParams = [
    PARAM.query,
    PARAM.rank,
    PARAM.element,
    PARAM.region,
    PARAM.monster,
  ].some((key) => params.has(key));
  const page: PageId = isPageId(rawPage)
    ? rawPage
    : hasCreatureParams
      ? 'criaturas'
      : 'inicio';

  const rawRank = params.get(PARAM.rank);
  const rank: RankFilter = RANK_ORDER.includes(rawRank as RankId)
    ? (rawRank as RankId)
    : 'todos';

  const rawElement = params.get(PARAM.element);
  const element: ElementFilter =
    rawElement !== null && rawElement in ELEMENTS
      ? (rawElement as ElementId)
      : 'todos';

  const rawRegion = params.get(PARAM.region);
  const region: RegionFilter =
    rawRegion !== null && REGION_ORDER.includes(rawRegion as RegionId)
      ? (rawRegion as RegionId)
      : 'todas';

  const monster = getMonsterById(MONSTERS, params.get(PARAM.monster));

  return {
    page,
    query: (params.get(PARAM.query) ?? '').slice(0, MAX_QUERY_LENGTH),
    rank,
    element,
    region,
    monsterId: monster?.id ?? null,
  };
}

export function buildCodexSearch(state: CodexUrlState): string {
  const params = new URLSearchParams();

  // «inicio» se omite salvo cuando hay un artículo abierto sobre la portada:
  // así al cerrarlo se vuelve a la portada y no al índice de criaturas.
  if (state.page !== 'inicio' || state.monsterId !== null) {
    params.set(PARAM.page, state.page);
  }

  const query = state.query.trim();
  if (query) params.set(PARAM.query, query);
  if (state.rank !== 'todos') params.set(PARAM.rank, state.rank);
  if (state.element !== 'todos') params.set(PARAM.element, state.element);
  if (state.region !== 'todas') params.set(PARAM.region, state.region);
  if (state.monsterId) params.set(PARAM.monster, state.monsterId);

  const search = params.toString();
  return search ? `?${search}` : '';
}

/**
 * Estado de la wiki en la URL:
 * - cambiar de página usa `pushState`;
 * - filtrar usa `replaceState`;
 * - abrir un artículo desde una lista usa `pushState` para que Atrás lo cierre.
 */
export function useCodexUrlState() {
  const [state, setState] = useState<CodexUrlState>(() =>
    parseCodexParams(window.location.search),
  );
  const stateRef = useRef(state);
  stateRef.current = state;
  const openedFromListRef = useRef(false);

  useEffect(() => {
    const handlePopState = () => {
      const next = parseCodexParams(window.location.search);
      if (!next.monsterId) openedFromListRef.current = false;
      stateRef.current = next;
      setState(next);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const writeUrl = useCallback(
    (next: CodexUrlState, mode: 'push' | 'replace', dialog = false) => {
      const url = `${window.location.pathname}${buildCodexSearch(next)}`;
      const historyState = {
        ...(window.history.state ?? {}),
        codex: true,
        dialog,
      };
      if (mode === 'push') {
        window.history.pushState(historyState, '', url);
      } else {
        window.history.replaceState(historyState, '', url);
      }
      stateRef.current = next;
      setState(next);
    },
    [],
  );

  const navigatePage = useCallback(
    (pageId: PageId) => {
      const current = stateRef.current;
      if (current.page === pageId && current.monsterId === null) return;
      openedFromListRef.current = false;
      writeUrl({ ...EMPTY_URL_STATE, page: pageId }, 'push');
    },
    [writeUrl],
  );

  const updateFilters = useCallback(
    (patch: Partial<Pick<CodexUrlState, 'query' | 'rank' | 'element' | 'region'>>) => {
      const current = stateRef.current;
      writeUrl(
        { ...current, ...patch, page: 'criaturas', monsterId: null },
        'replace',
      );
    },
    [writeUrl],
  );

  const clearFilters = useCallback(() => {
    const current = stateRef.current;
    writeUrl(
      { ...EMPTY_URL_STATE, page: 'criaturas', monsterId: current.monsterId },
      'replace',
    );
  }, [writeUrl]);

  const openMonster = useCallback(
    (id: string) => {
      if (!getMonsterById(MONSTERS, id)) return;
      const current = stateRef.current;
      const next = { ...current, monsterId: id };
      if (current.monsterId === null) {
        openedFromListRef.current = true;
        writeUrl(next, 'push', true);
      } else {
        writeUrl(next, 'replace', true);
      }
    },
    [writeUrl],
  );

  const closeMonster = useCallback(() => {
    const current = stateRef.current;
    if (current.monsterId === null) return;

    if (openedFromListRef.current && window.history.state?.dialog === true) {
      openedFromListRef.current = false;
      const next = { ...current, monsterId: null };
      stateRef.current = next;
      setState(next);
      window.history.back();
      return;
    }

    writeUrl({ ...current, monsterId: null }, 'replace', false);
  }, [writeUrl]);

  return {
    state,
    navigatePage,
    updateFilters,
    clearFilters,
    openMonster,
    closeMonster,
  };
}
