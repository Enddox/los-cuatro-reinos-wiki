import type { CSSProperties } from 'react';
import {
  ELEMENTS,
  ELEMENT_ORDER,
  REGIONS,
  REGION_ORDER,
  RANKS,
  RANK_ORDER,
} from '../data/meta';
import type { ElementId, RankId, RegionId } from '../data/types';
import { ArrowRightIcon } from './icons';

interface WikiCategoriesProps {
  rankCounts: Record<RankId, number>;
  elementCounts: Record<ElementId, number>;
  regionCounts: Record<RegionId, number>;
  onPickRank: (rank: RankId) => void;
  onPickElement: (element: ElementId) => void;
  onPickRegion: (region: RegionId) => void;
}

function creatureCount(count: number): string {
  return `${count} ${count === 1 ? 'criatura' : 'criaturas'}`;
}

/** Portal de categorías de la wiki: enlaza al índice ya filtrado. */
export function WikiCategories({
  rankCounts,
  elementCounts,
  regionCounts,
  onPickRank,
  onPickElement,
  onPickRegion,
}: WikiCategoriesProps) {
  return (
    <section className="categories" id="categorias" aria-labelledby="categories-title">
      <div className="container">
        <header className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Explorar la wiki</p>
            <h2 id="categories-title">Categorías</h2>
          </div>
          <p className="section-heading__lead">
            Entra por rango, afinidad o zona para revisar las ideas del tomo. La wiki aplicará el
            filtro y te llevará al índice de criaturas.
          </p>
        </header>

        <div className="category-zones">
          <h3>Por zona</h3>
          <ul className="category-list category-list--zones">
            {REGION_ORDER.map((regionId) => {
              const meta = REGIONS[regionId];
              return (
                <li key={regionId}>
                  <a
                    className="category-link category-link--zone"
                    href="#codice"
                    style={{ '--cat-color': meta.color } as CSSProperties}
                    onClick={() => onPickRegion(regionId)}
                  >
                    <span className="category-link__dot" aria-hidden="true" />
                    <span className="category-link__name">{meta.label}</span>
                    <span className="category-link__count">
                      {creatureCount(regionCounts[regionId])}
                    </span>
                    <ArrowRightIcon size={15} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="categories__grid">
          <div className="category-group">
            <h3>Por rango</h3>
            <ul className="category-list">
              {RANK_ORDER.map((rankId) => {
                const meta = RANKS[rankId];
                return (
                  <li key={rankId}>
                    <a
                      className="category-link"
                      href="#codice"
                      style={{ '--cat-color': meta.color } as CSSProperties}
                      onClick={() => onPickRank(rankId)}
                    >
                      <span className="category-link__mark" aria-hidden="true">
                        {meta.numeral}
                      </span>
                      <span className="category-link__name">{meta.plural}</span>
                      <span className="category-link__count">
                        {creatureCount(rankCounts[rankId])}
                      </span>
                      <ArrowRightIcon size={15} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="category-group">
            <h3>Por afinidad</h3>
            <ul className="category-list category-list--elements">
              {ELEMENT_ORDER.map((elementId) => {
                const meta = ELEMENTS[elementId];
                return (
                  <li key={elementId}>
                    <a
                      className="category-link category-link--element"
                      href="#codice"
                      style={{ '--cat-color': meta.color } as CSSProperties}
                      onClick={() => onPickElement(elementId)}
                    >
                      <span className="category-link__dot" aria-hidden="true" />
                      <span className="category-link__name">{meta.label}</span>
                      <span className="category-link__count">
                        {creatureCount(elementCounts[elementId])}
                      </span>
                      <ArrowRightIcon size={15} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
