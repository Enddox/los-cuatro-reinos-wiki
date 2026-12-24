import type { CSSProperties } from 'react';
import type { Monster } from '../data/types';
import { groupByRank } from '../lib/catalog';
import { ArrowRightIcon } from './icons';
import { MonsterCard } from './MonsterCard';

interface MonsterGridProps {
  monsters: Monster[];
  onOpen: (id: string) => void;
  onClear: () => void;
  onSuggestion: (query: string) => void;
}

const SUGGESTIONS = ['dragón', 'veneno', 'fuego'];

export function MonsterGrid({ monsters, onOpen, onClear, onSuggestion }: MonsterGridProps) {
  if (monsters.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state__mark" aria-hidden="true">
          ¶
        </span>
        <h3>Ninguna criatura coincide</h3>
        <p>
          Prueba con otro nombre, una habilidad o una afinidad distinta. Si quieres, empieza
          por una de estas búsquedas:
        </p>
        <div className="empty-state__actions">
          {SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="suggestion-chip"
              onClick={() => onSuggestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn--secondary btn--sm" onClick={onClear}>
          Limpiar filtros
          <ArrowRightIcon size={15} />
        </button>
      </div>
    );
  }

  const groups = groupByRank(monsters);

  return (
    <div className="rank-groups">
      {groups.map(({ rank, monsters: rankMonsters }) => (
        <section
          key={rank.id}
          className="rank-section"
          aria-labelledby={`rank-title-${rank.id}`}
          style={{ '--rank-color': rank.color } as CSSProperties}
        >
          <header className="rank-section__head">
            <div className="rank-section__title">
              <span className="rank-section__numeral" aria-hidden="true">
                {rank.numeral}
              </span>
              <div>
                <p className="eyebrow eyebrow--small">Rango {rank.numeral}</p>
                <h3 id={`rank-title-${rank.id}`}>{rank.plural}</h3>
              </div>
            </div>
            <p className="rank-section__desc">{rank.description}</p>
            <span className="rank-section__count">
              {rankMonsters.length} {rankMonsters.length === 1 ? 'criatura' : 'criaturas'}
            </span>
          </header>

          <div className="card-grid">
            {rankMonsters.map((monster) => (
              <MonsterCard key={monster.id} monster={monster} onOpen={onOpen} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
