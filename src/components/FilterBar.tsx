import { useEffect, useRef, type CSSProperties } from 'react';
import { ELEMENTS, REGIONS, REGION_ORDER, RANKS, RANK_ORDER } from '../data/meta';
import type { ElementFilter, RankFilter, RegionFilter } from '../lib/catalog';
import { CloseIcon, SearchIcon } from './icons';

interface FilterBarProps {
  query: string;
  rank: RankFilter;
  element: ElementFilter;
  region: RegionFilter;
  rankCounts: Record<RankFilter, number>;
  elementCounts: Record<ElementFilter, number>;
  regionCounts: Record<RegionFilter, number>;
  resultCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onQueryChange: (value: string) => void;
  onRankChange: (value: RankFilter) => void;
  onElementChange: (value: ElementFilter) => void;
  onRegionChange: (value: RegionFilter) => void;
  onClear: () => void;
}

export function FilterBar({
  query,
  rank,
  element,
  region,
  rankCounts,
  elementCounts,
  regionCounts,
  resultCount,
  totalCount,
  hasActiveFilters,
  onQueryChange,
  onRankChange,
  onElementChange,
  onRegionChange,
  onClear,
}: FilterBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Atajo de teclado: "/" enfoca el buscador si no se está escribiendo en un campo.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('dialog[open]')) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="filter-deck">
      <div className="container filter-deck__inner">
        <div className="filter-deck__row filter-deck__row--primary">
          <div className="search-field">
            <label htmlFor="buscador" className="sr-only">
              Buscar criaturas
            </label>
            <SearchIcon size={18} className="search-field__icon" />
            <input
              ref={inputRef}
              id="buscador"
              name="q"
              type="search"
              className="search-field__input"
              placeholder="Buscar nombre, habilidad o botín…"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              autoComplete="off"
              spellCheck={false}
              maxLength={80}
              enterKeyHint="search"
              aria-describedby="search-hint"
            />
            <span id="search-hint" className="sr-only">
              Pulsa la barra inclinada para enfocar el buscador. Los resultados se filtran mientras escribes.
            </span>
            {query !== '' && (
              <button
                type="button"
                className="search-field__clear"
                onClick={() => {
                  onQueryChange('');
                  inputRef.current?.focus();
                }}
                aria-label="Borrar búsqueda"
              >
                <CloseIcon size={16} />
              </button>
            )}
          </div>

          <div className="rank-tabs" role="group" aria-label="Filtrar por rango">
            <button
              type="button"
              className="rank-tab rank-tab--all"
              aria-pressed={rank === 'todos'}
              onClick={() => onRankChange('todos')}
            >
              <span>Todos</span>
              <span className="rank-tab__count">{rankCounts.todos}</span>
            </button>
            {RANK_ORDER.map((rankId) => {
              const meta = RANKS[rankId];
              return (
                <button
                  key={rankId}
                  type="button"
                  className="rank-tab"
                  style={{ '--tab-color': meta.color } as CSSProperties}
                  aria-pressed={rank === rankId}
                  onClick={() => onRankChange(rankId)}
                >
                  <span className="rank-tab__mark" aria-hidden="true">
                    {meta.numeral}
                  </span>
                  <span>{meta.plural}</span>
                  <span className="rank-tab__count">{rankCounts[rankId]}</span>
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button type="button" className="btn btn--text btn--sm filter-deck__clear" onClick={onClear}>
              <CloseIcon size={14} />
              Limpiar filtros
            </button>
          )}
        </div>

        <div className="filter-deck__row filter-deck__row--secondary">
          <div className="element-chips" role="group" aria-label="Filtrar por afinidad">
            <span className="element-chips__label" aria-hidden="true">
              Afinidad
            </span>
            <button
              type="button"
              className="element-chip element-chip--all"
              aria-pressed={element === 'todos'}
              onClick={() => onElementChange('todos')}
            >
              Todas
              <span className="element-chip__count">{elementCounts.todos}</span>
            </button>
            {Object.values(ELEMENTS).map((meta) => (
              <button
                key={meta.id}
                type="button"
                className="element-chip"
                style={{ '--chip-color': meta.color } as CSSProperties}
                aria-pressed={element === meta.id}
                onClick={() => onElementChange(meta.id)}
              >
                <span>{meta.label}</span>
                <span className="element-chip__count">{elementCounts[meta.id]}</span>
              </button>
            ))}
          </div>

          <p className="filter-deck__status" role="status" aria-live="polite">
            <strong>{resultCount}</strong> {resultCount === 1 ? 'criatura' : 'criaturas'} de {totalCount}
          </p>
        </div>

        <div className="filter-deck__row filter-deck__row--zones">
          <div className="element-chips zone-chips" role="group" aria-label="Filtrar por zona">
            <span className="element-chips__label" aria-hidden="true">
              Zona
            </span>
            <button
              type="button"
              className="element-chip element-chip--all"
              aria-pressed={region === 'todas'}
              onClick={() => onRegionChange('todas')}
            >
              Ambas zonas
              <span className="element-chip__count">{regionCounts.todas}</span>
            </button>
            {REGION_ORDER.map((regionId) => {
              const meta = REGIONS[regionId];
              return (
                <button
                  key={regionId}
                  type="button"
                  className="element-chip"
                  style={{ '--chip-color': meta.color } as CSSProperties}
                  aria-pressed={region === regionId}
                  onClick={() => onRegionChange(regionId)}
                >
                  <span>{meta.label}</span>
                  <span className="element-chip__count">{regionCounts[regionId]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
