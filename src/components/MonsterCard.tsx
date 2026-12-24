import type { CSSProperties } from 'react';
import { REGIONS, RANKS } from '../data/meta';
import type { Monster } from '../data/types';
import { catalogNumber } from '../lib/catalog';
import { ElementTag, RankBadge, StatusBadge } from './Badges';
import { ArrowRightIcon } from './icons';

interface MonsterCardProps {
  monster: Monster;
  onOpen: (id: string) => void;
}

function excerptOf(text: string, maxLength = 170): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace).replace(/[.,;:]$/, '')}…`;
}

/**
 * Entrada de la wiki, solo con texto. El botón del título se estira sobre
 * toda la tarjeta para que cualquier clic abra el artículo.
 */
export function MonsterCard({ monster, onOpen }: MonsterCardProps) {
  const rank = RANKS[monster.rank];
  const number = String(catalogNumber(monster)).padStart(3, '0');
  const abilityLabel = monster.abilities.length === 1 ? 'habilidad' : 'habilidades';
  const dropLabel = monster.drops.length === 1 ? 'botín' : 'botines';
  const excerpt = excerptOf(monster.lore);

  return (
    <article
      className="monster-card"
      data-rank={monster.rank}
      style={{ '--rank-color': rank.color } as CSSProperties}
    >
      <div className="monster-card__head">
        <RankBadge rank={monster.rank} />
        <div className="monster-card__head-right">
          <StatusBadge status={monster.status} compact />
          <span className="monster-card__number" aria-hidden="true">
            {number}
          </span>
        </div>
      </div>

      <div className="monster-card__elements">
        {monster.elements.map((element) => (
          <ElementTag key={element} element={element} />
        ))}
        <span className="region-tag" title="Zona del bestiario">
          {REGIONS[monster.region].label}
        </span>
      </div>

      <h4 className="monster-card__name">
        <button
          type="button"
          className="monster-card__hit"
          onClick={() => onOpen(monster.id)}
        >
          <span className="monster-card__hit-text" aria-hidden="true">
            <span className="monster-card__initial">{monster.name.charAt(0)}</span>
            {monster.name.slice(1)}
          </span>
          <span className="sr-only">{monster.name}, abrir artículo</span>
        </button>
      </h4>

      <p className="monster-card__tagline">{monster.tagline}</p>
      <p className="monster-card__excerpt">
        <span className="dropcap" aria-hidden="true">
          {excerpt.charAt(0)}
        </span>
        {excerpt.slice(1)}
      </p>

      <div className="monster-card__footer">
        <span className="monster-card__meta">
          {monster.abilities.length} {abilityLabel} · {monster.drops.length} {dropLabel}
        </span>
        <span className="monster-card__cta" aria-hidden="true">
          Leer artículo
          <ArrowRightIcon size={17} />
        </span>
      </div>
    </article>
  );
}
