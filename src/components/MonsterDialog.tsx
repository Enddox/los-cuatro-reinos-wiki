import { useEffect, useRef } from 'react';
import { EFFECTS, REGIONS, RANKS, STATUSES } from '../data/meta';
import type { Monster } from '../data/types';
import { catalogNumber, getRelatedMonsters } from '../lib/catalog';
import { DropTierBadge, ElementTag, RankBadge, StatusBadge } from './Badges';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './icons';

interface MonsterDialogProps {
  monster: Monster | null;
  allMonsters: Monster[];
  navigation: Monster[];
  position: number;
  canPrev: boolean;
  canNext: boolean;
  onClose: () => void;
  onOpenRelated: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

const VERSE_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export function MonsterDialog({
  monster,
  allMonsters,
  navigation,
  position,
  canPrev,
  canNext,
  onClose,
  onOpenRelated,
  onPrev,
  onNext,
}: MonsterDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isOpen = monster !== null;
  const monsterId = monster?.id ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
      document.documentElement.classList.add('modal-open');
    } else {
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('modal-open');
    }
  }, [isOpen]);

  useEffect(() => {
    if (!monsterId) return;
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
    const frame = window.requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [monsterId]);

  useEffect(
    () => () => {
      document.documentElement.classList.remove('modal-open');
    },
    [],
  );

  const related = monster ? getRelatedMonsters(monster, allMonsters) : [];
  const missingCooldowns = monster
    ? monster.abilities.filter((ability) => ability.cooldown === null && !ability.passive).length
    : 0;
  const unrankedDrops = monster
    ? monster.drops.filter((drop) => drop.tier === 'drop').length
    : 0;
  const notes: string[] = [];
  if (missingCooldowns > 0) {
    notes.push(
      `${missingCooldowns} ${missingCooldowns === 1 ? 'habilidad no tiene' : 'habilidades no tienen'} cooldown indicado en el manuscrito.`,
    );
  }
  if (unrankedDrops > 0) {
    notes.push(
      `${unrankedDrops === 1 ? 'El nivel de rareza de un botín no aparece' : 'El nivel de rareza de varios botines no aparece'} en el manuscrito.`,
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="detail-dialog"
      aria-labelledby={monster ? 'detail-title' : undefined}
      aria-label={monster ? undefined : 'Artículo de criatura'}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {monster && (
        <div className="detail">
          <header className="detail__bar">
            <p className="detail__index" aria-live="polite">
              <span className="detail__index-num">
                Artículo {String(catalogNumber(monster)).padStart(3, '0')}
              </span>
              <span className="detail__index-sep" aria-hidden="true">
                ·
              </span>
              <span className="detail__index-pos">
                {position > 0 ? (
                  <>
                    {position} de {navigation.length}
                    <span className="detail__index-context"> en la lista</span>
                  </>
                ) : (
                  'Fuera del filtro actual'
                )}
              </span>
            </p>

            <div className="detail__bar-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={onPrev}
                disabled={!canPrev}
                aria-label="Criatura anterior en la lista"
                title="Criatura anterior"
              >
                <ArrowLeftIcon size={18} />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={onNext}
                disabled={!canNext}
                aria-label="Criatura siguiente en la lista"
                title="Criatura siguiente"
              >
                <ArrowRightIcon size={18} />
              </button>
              <span className="detail__bar-divider" aria-hidden="true" />
              <button
                type="button"
                className="icon-btn detail__close"
                onClick={onClose}
                aria-label="Cerrar artículo"
                title="Cerrar (Esc)"
              >
                <CloseIcon size={20} />
              </button>
            </div>
          </header>

          <div className="detail__scroll" ref={scrollRef}>
            <article className="detail__page">
              <header className="detail__heading">
                <p className="detail__kicker">
                  Rango {RANKS[monster.rank].numeral} · {RANKS[monster.rank].label}
                  <span aria-hidden="true"> · </span>
                  {RANKS[monster.rank].plural}
                </p>
                <h2 id="detail-title" ref={headingRef} tabIndex={-1} className="detail__name">
                  {monster.name}
                </h2>
                <div className="detail__badges">
                  <RankBadge rank={monster.rank} />
                  {monster.elements.map((element) => (
                    <ElementTag key={element} element={element} />
                  ))}
                  <span className="region-tag" title="Zona del bestiario">
                    Zona {REGIONS[monster.region].label}
                  </span>
                  <StatusBadge status={monster.status} />
                </div>
                <p className="detail__tagline">{monster.tagline}</p>
              </header>

              <div className="detail__grid">
                <div className="detail__main">
                  <section className="detail-section" aria-labelledby="detail-lore-title">
                    <h3 id="detail-lore-title">Relato de campo</h3>
                    <p className="detail__lore">{monster.lore}</p>
                  </section>

                  <section className="detail-section" aria-labelledby="detail-abilities-title">
                    <div className="detail-section__head">
                      <h3 id="detail-abilities-title">Habilidades</h3>
                      <span className="detail-section__count">{monster.abilities.length}</span>
                    </div>
                    <ol className="ability-list">
                      {monster.abilities.map((ability, index) => (
                        <li key={`${ability.name}-${index}`} className="ability">
                          <div className="ability__head">
                            <span className="ability__verse" aria-hidden="true">
                              {VERSE_NUMERALS[index] ?? index + 1}
                            </span>
                            <h4>{ability.name}</h4>
                            {ability.passive ? (
                              <span
                                className="cooldown-pill cooldown-pill--passive"
                                title="Habilidad pasiva: no tiene cooldown"
                              >
                                Pasiva
                              </span>
                            ) : (
                              <span
                                className={
                                  ability.cooldown === null
                                    ? 'cooldown-pill cooldown-pill--empty'
                                    : 'cooldown-pill'
                                }
                                title={
                                  ability.cooldown === null
                                    ? 'El manuscrito no indica el cooldown de esta habilidad'
                                    : `Cooldown: ${ability.cooldown} ${ability.cooldown === 1 ? 'turno' : 'turnos'}`
                                }
                              >
                                {ability.cooldown === null
                                  ? 'Cooldown: sin dato'
                                  : `Cooldown: ${ability.cooldown} ${ability.cooldown === 1 ? 'turno' : 'turnos'}`}
                              </span>
                            )}
                          </div>
                          <p>{ability.description}</p>
                          {ability.effects.length > 0 && (
                            <ul className="effect-list" aria-label="Efectos de la habilidad">
                              {ability.effects.map((effect) => (
                                <li key={effect}>{EFFECTS[effect].label}</li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section className="detail-section" aria-labelledby="detail-loot-title">
                    <div className="detail-section__head">
                      <h3 id="detail-loot-title">Botín</h3>
                      {monster.drops.length > 0 && (
                        <span className="detail-section__count">{monster.drops.length}</span>
                      )}
                    </div>
                    {monster.drops.length > 0 ? (
                      <ul className="loot-list">
                        {monster.drops.map((drop) => (
                          <li key={`${drop.tier}-${drop.name}`}>
                            <DropTierBadge tier={drop.tier} />
                            <span>{drop.name}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="detail__empty">
                        El manuscrito no registra botín para esta criatura.
                      </p>
                    )}
                  </section>

                  {related.length > 0 && (
                    <section className="detail-section" aria-labelledby="detail-related-title">
                      <div className="detail-section__head">
                        <h3 id="detail-related-title">Artículos relacionados</h3>
                      </div>
                      <div className="related-list">
                        {related.map((linked) => (
                          <button
                            key={linked.id}
                            type="button"
                            className="related-card"
                            onClick={() => onOpenRelated(linked.id)}
                          >
                            <RankBadge rank={linked.rank} />
                            <span className="related-card__name">{linked.name}</span>
                            <span className="related-card__tagline">{linked.tagline}</span>
                            <span className="related-card__arrow" aria-hidden="true">
                              <ArrowRightIcon size={16} />
                            </span>
                          </button>
                        ))}
                      </div>
                    </section>
                  )}

                  {notes.length > 0 && (
                    <p className="detail__source-note">
                      <strong>Nota de edición.</strong> <span>{notes.join(' ')}</span>
                    </p>
                  )}
                </div>

                <aside className="detail__margin" aria-label="Notas de campo">
                  <section className="margin-block">
                    <h3>Estado de desarrollo</h3>
                    <p className="status-note">{STATUSES[monster.status].description}</p>
                  </section>

                  <section className="margin-block">
                    <h3>Datos de campo</h3>
                    <dl className="field-data">
                      <div>
                        <dt>Zona</dt>
                        <dd>{REGIONS[monster.region].label}</dd>
                      </div>
                      {monster.size && (
                        <div>
                          <dt>Tamaño</dt>
                          <dd>{monster.size}</dd>
                        </div>
                      )}
                      {monster.habitat && (
                        <div>
                          <dt>Hábitat</dt>
                          <dd>{monster.habitat}</dd>
                        </div>
                      )}
                    </dl>
                  </section>

                  {monster.weaknesses && monster.weaknesses.length > 0 && (
                    <section className="margin-block">
                      <h3>Debilidades</h3>
                      <ul className="weakness-list">
                        {monster.weaknesses.map((weakness) => (
                          <li key={weakness}>{weakness}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {monster.initialDefense && monster.initialDefense.length > 0 && (
                    <section className="margin-block">
                      <h3>Defensa inicial</h3>
                      <dl className="defense-data">
                        {monster.initialDefense.map((row) => (
                          <div key={row.range}>
                            <dt>{row.range}</dt>
                            <dd>{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  )}

                  {monster.traits.length > 0 && (
                    <section className="margin-block">
                      <h3>Rasgos</h3>
                      <ul className="traits">
                        {monster.traits.map((trait) => (
                          <li key={trait}>{trait}</li>
                        ))}
                      </ul>
                    </section>
                  )}
                </aside>
              </div>
            </article>
          </div>
        </div>
      )}
    </dialog>
  );
}
