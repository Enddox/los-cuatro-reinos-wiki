import { WIKI_CONTENT_PAGES, type PageId } from '../data/wiki';
import { ArrowRightIcon } from './icons';
import { WikiLink } from './WikiLink';

interface WikiHomeProps {
  onNavigate: (page: PageId) => void;
}

/** Índice de secciones de la wiki, en la portada. */
export function WikiHome({ onNavigate }: WikiHomeProps) {
  return (
    <section className="wiki-index" id="secciones" aria-labelledby="wiki-index-title">
      <div className="container">
        <header className="section-heading section-heading--split">
          <div>
            <p className="eyebrow">Índice de la wiki</p>
            <h2 id="wiki-index-title">Secciones</h2>
          </div>
          <p className="section-heading__lead">
            Todo lo que el equipo ha documentado hasta ahora. Cada sección tiene su propia
            página; lo que aún no está decidido aparece marcado como «Por aclarar».
          </p>
        </header>

        <div className="index-grid">
          {WIKI_CONTENT_PAGES.map((page) => (
            <WikiLink
              key={page.id}
              page={page.id}
              onNavigate={onNavigate}
              className="index-card"
            >
              <span className="index-card__top">
                <span className="index-card__numeral" aria-hidden="true">
                  {page.numeral}
                </span>
                <span className="index-card__eyebrow">{page.eyebrow}</span>
              </span>
              <span className="index-card__title">{page.title}</span>
              <span className="index-card__desc">{page.description}</span>
              <span className="index-card__foot">
                <span className="index-card__meta">{page.meta}</span>
                <span className="index-card__cta" aria-hidden="true">
                  Abrir
                  <ArrowRightIcon size={17} />
                </span>
              </span>
            </WikiLink>
          ))}
        </div>
      </div>
    </section>
  );
}
