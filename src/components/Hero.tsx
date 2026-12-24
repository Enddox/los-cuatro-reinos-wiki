import { ELEMENT_ORDER, ELEMENTS, RANKS, RANK_ORDER } from '../data/meta';
import { MONSTERS } from '../data/monsters';
import type { Monster } from '../data/types';
import type { PageId } from '../data/wiki';
import { catalogNumber } from '../lib/catalog';
import { StatusBadge } from './Badges';
import { ArrowRightIcon, ShuffleIcon } from './icons';
import { WikiLink } from './WikiLink';

const MONSTER_COUNT = MONSTERS.length;
const ABILITY_COUNT = MONSTERS.reduce((total, monster) => total + monster.abilities.length, 0);

interface HeroProps {
  featured: Monster;
  onOpen: (id: string) => void;
  onNavigate: (page: PageId) => void;
  onRandom: () => void;
}

export function Hero({ featured, onOpen, onNavigate, onRandom }: HeroProps) {
  const rank = RANKS[featured.rank];
  const number = String(catalogNumber(featured)).padStart(3, '0');
  const elements = featured.elements.map((id) => ELEMENTS[id].label).join(' y ');
  const dropCount = featured.drops.length;

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            Wiki de desarrollo · Preproducción
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__title-main">Wiki</span>
            <span className="hero__title-sub">de Los Cuatro Reinos</span>
          </h1>

          <p className="hero__volume">Criaturas de las zonas volcánica-desértica y ártica</p>

          <p className="hero__ornament" aria-hidden="true">
            <span />
            ✦
            <span />
          </p>

          <p className="hero__lead">
            Documentación interna para el equipo de Los Cuatro Reinos. El juego todavía no ha
            empezado a desarrollarse: este tomo reúne ochenta criaturas pensadas para las zonas
            volcánica-desértica y ártica —habilidades, tiempos de cooldown, botín y relatos— para
            consultar qué hay ideado y valorar qué implementar.
          </p>

          <p className="dev-note">
            <strong>Estado del proyecto</strong>
            <span>
              Preproducción · desarrollo no iniciado. Todo lo documentado aquí son ideas y
              propuestas para el equipo, no características implementadas.
            </span>
          </p>

          <div className="hero__actions">
            <WikiLink
              page="criaturas"
              onNavigate={onNavigate}
              className="btn btn--primary btn--lg"
            >
              Explorar las criaturas
              <ArrowRightIcon size={18} />
            </WikiLink>
            <button type="button" className="btn btn--secondary btn--lg" onClick={onRandom}>
              <ShuffleIcon size={18} />
              Criatura al azar
            </button>
          </div>

          <dl className="hero__stats" aria-label="Resumen del tomo">
            <div>
              <dt>Criaturas</dt>
              <dd>{MONSTER_COUNT}</dd>
            </div>
            <div>
              <dt>Rangos</dt>
              <dd>{RANK_ORDER.length}</dd>
            </div>
            <div>
              <dt>Afinidades</dt>
              <dd>{ELEMENT_ORDER.length}</dd>
            </div>
            <div>
              <dt>Habilidades</dt>
              <dd>{ABILITY_COUNT}</dd>
            </div>
          </dl>
        </div>

        <aside className="hero__showcase" aria-label="Artículo destacado">
          <button type="button" className="featured" onClick={() => onOpen(featured.id)}>
            <span className="featured__head">
              <span className="featured__ribbon">Artículo destacado</span>
              <span className="featured__number" aria-hidden="true">
                {number}
              </span>
            </span>

            <span className="featured__meta">
              <span>Rango {rank.numeral}</span>
              <span aria-hidden="true">·</span>
              <span>{rank.label}</span>
              <span aria-hidden="true">·</span>
              <span>{elements}</span>
              <StatusBadge status={featured.status} />
            </span>

            <span className="featured__name">{featured.name}</span>

            <span className="featured__tagline">{featured.tagline}</span>
            <span className="featured__lore">{featured.lore}</span>

            <span className="featured__foot">
              <span className="featured__facts">
                {featured.abilities.length} habilidades · {dropCount} {dropCount === 1 ? 'botín' : 'botines'}
              </span>
              <span className="featured__cta">
                Leer artículo completo
                <ArrowRightIcon size={16} />
              </span>
            </span>
          </button>
        </aside>
      </div>
    </section>
  );
}
