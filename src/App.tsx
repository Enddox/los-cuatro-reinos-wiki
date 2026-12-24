import { useDeferredValue, useEffect, useRef } from 'react';
import { FilterBar } from './components/FilterBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowToRead } from './components/HowToRead';
import { MonsterDialog } from './components/MonsterDialog';
import { MonsterGrid } from './components/MonsterGrid';
import { WikiCategories } from './components/WikiCategories';
import { WikiHome } from './components/WikiHome';
import { PageHead } from './components/WikiUI';
import { MONSTERS } from './data/monsters';
import { getWikiPage, type PageId } from './data/wiki';
import {
  countByElement,
  countByRank,
  countByRegion,
  filterMonsters,
  getMonsterById,
  hasActiveFilters,
  type ElementFilter,
  type RankFilter,
  type RegionFilter,
} from './lib/catalog';
import { useCodexUrlState } from './lib/urlState';
import { ArmoniaCaosPage } from './pages/ArmoniaCaosPage';
import { ComercioPage } from './pages/ComercioPage';
import { EquipamientoPage } from './pages/EquipamientoPage';
import { IdeasPage } from './pages/IdeasPage';
import { MonstruosPage } from './pages/MonstruosPage';
import { PorAclararPage } from './pages/PorAclararPage';
import { ReglasPage } from './pages/ReglasPage';

const FEATURED_ID = 'dragon-anciano';

export default function App() {
  const {
    state,
    navigatePage,
    updateFilters,
    clearFilters,
    openMonster,
    closeMonster,
  } = useCodexUrlState();
  const deferredQuery = useDeferredValue(state.query);
  const mainRef = useRef<HTMLElement>(null);
  const previousPageRef = useRef<PageId>(state.page);

  const filtered = filterMonsters(MONSTERS, {
    query: deferredQuery,
    rank: state.rank,
    element: state.element,
    region: state.region,
  });

  const rankCounts = countByRank(
    filterMonsters(MONSTERS, {
      query: deferredQuery,
      rank: 'todos',
      element: state.element,
      region: state.region,
    }),
  );
  const elementCounts = countByElement(
    filterMonsters(MONSTERS, {
      query: deferredQuery,
      rank: state.rank,
      element: 'todos',
      region: state.region,
    }),
  );
  const regionCounts = countByRegion(
    filterMonsters(MONSTERS, {
      query: deferredQuery,
      rank: state.rank,
      element: state.element,
      region: 'todas',
    }),
  );

  const selected = getMonsterById(MONSTERS, state.monsterId);
  const selectedIsVisible =
    state.page === 'criaturas' &&
    selected !== null &&
    filtered.some((monster) => monster.id === selected.id);
  const navigation = selected && selectedIsVisible ? filtered : MONSTERS;
  const selectedIndex = selected
    ? navigation.findIndex((monster) => monster.id === selected.id)
    : -1;

  const featured = getMonsterById(MONSTERS, FEATURED_ID) ?? MONSTERS[0];
  const categoryRankCounts = countByRank(MONSTERS);
  const categoryElementCounts = countByElement(MONSTERS);
  const categoryRegionCounts = countByRegion(MONSTERS);
  const activeFilters = hasActiveFilters({
    query: state.query,
    rank: state.rank,
    element: state.element,
    region: state.region,
  });

  // Al cambiar de página se vuelve arriba y el foco pasa al contenido.
  useEffect(() => {
    if (previousPageRef.current === state.page) return;
    previousPageRef.current = state.page;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    mainRef.current?.focus({ preventScroll: true });
  }, [state.page]);

  const handleNavigatePage = (pageId: PageId) => {
    if (pageId === state.page) {
      if (state.monsterId === null) window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }
    navigatePage(pageId);
  };

  const handleRandom = () => {
    const pool = MONSTERS.filter((monster) => monster.id !== state.monsterId);
    const random = pool[Math.floor(Math.random() * pool.length)] ?? MONSTERS[0];
    openMonster(random.id);
  };

  const handleQueryChange = (query: string) => updateFilters({ query: query.slice(0, 80) });
  const handleRankChange = (rank: RankFilter) => updateFilters({ rank });
  const handleElementChange = (element: ElementFilter) => updateFilters({ element });
  const handleRegionChange = (region: RegionFilter) => updateFilters({ region });

  const handleSuggestion = (query: string) =>
    updateFilters({ query, rank: 'todos', element: 'todos', region: 'todas' });

  const previousMonster = selectedIndex > 0 ? navigation[selectedIndex - 1] : null;
  const nextMonster =
    selectedIndex >= 0 && selectedIndex < navigation.length - 1
      ? navigation[selectedIndex + 1]
      : null;

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Header page={state.page} onNavigate={handleNavigatePage} onRandom={handleRandom} />

      <main id="contenido" tabIndex={-1} ref={mainRef}>
        {state.page === 'inicio' && (
          <>
            <Hero
              featured={featured}
              onOpen={openMonster}
              onNavigate={handleNavigatePage}
              onRandom={handleRandom}
            />
            <WikiHome onNavigate={handleNavigatePage} />
          </>
        )}

        {state.page === 'criaturas' && (
          <>
            <PageHead page={getWikiPage('criaturas')} />

            <WikiCategories
              rankCounts={categoryRankCounts}
              elementCounts={categoryElementCounts}
              regionCounts={categoryRegionCounts}
              onPickRank={(rank) =>
                updateFilters({ query: '', rank, element: 'todos', region: 'todas' })
              }
              onPickElement={(element) =>
                updateFilters({ query: '', rank: 'todos', element, region: 'todas' })
              }
              onPickRegion={(region) =>
                updateFilters({ query: '', rank: 'todos', element: 'todos', region })
              }
            />
            <HowToRead />

            <section className="codex" id="codice" aria-labelledby="codex-title">
              <div className="container">
                <header className="section-heading section-heading--split codex__heading">
                  <div>
                    <p className="eyebrow">Índice de criaturas</p>
                    <h2 id="codex-title">Las ochenta criaturas</h2>
                  </div>
                  <p className="section-heading__lead">
                    Busca por nombre, habilidad o botín, o cruza rango, afinidad y zona. Todo lo
                    listado son ideas pendientes de decidir o implementar. Los filtros y el
                    artículo abierto quedan guardados en la dirección para compartirlos con el
                    equipo.
                  </p>
                </header>
              </div>

              <FilterBar
                query={state.query}
                rank={state.rank}
                element={state.element}
                region={state.region}
                rankCounts={rankCounts}
                elementCounts={elementCounts}
                regionCounts={regionCounts}
                resultCount={filtered.length}
                totalCount={MONSTERS.length}
                hasActiveFilters={activeFilters}
                onQueryChange={handleQueryChange}
                onRankChange={handleRankChange}
                onElementChange={handleElementChange}
                onRegionChange={handleRegionChange}
                onClear={clearFilters}
              />

              <div className="container codex__results">
                <MonsterGrid
                  monsters={filtered}
                  onOpen={openMonster}
                  onClear={clearFilters}
                  onSuggestion={handleSuggestion}
                />
              </div>
            </section>
          </>
        )}

        {state.page === 'reglas' && <ReglasPage />}
        {state.page === 'comercio' && <ComercioPage />}
        {state.page === 'equipamiento' && <EquipamientoPage />}
        {state.page === 'armonia-caos' && <ArmoniaCaosPage />}
        {state.page === 'monstruos' && <MonstruosPage />}
        {state.page === 'ideas' && <IdeasPage />}
        {state.page === 'por-aclarar' && <PorAclararPage onNavigate={handleNavigatePage} />}
      </main>

      <Footer />

      <MonsterDialog
        monster={selected}
        allMonsters={MONSTERS}
        navigation={navigation}
        position={selectedIndex + 1}
        canPrev={previousMonster !== null}
        canNext={nextMonster !== null}
        onClose={closeMonster}
        onOpenRelated={openMonster}
        onPrev={() => {
          if (previousMonster) openMonster(previousMonster.id);
        }}
        onNext={() => {
          if (nextMonster) openMonster(nextMonster.id);
        }}
      />
    </>
  );
}
