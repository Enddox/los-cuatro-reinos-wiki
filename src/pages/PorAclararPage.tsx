import { PageHead } from '../components/WikiUI';
import { WikiLink } from '../components/WikiLink';
import {
  PENDING_COUNT,
  PENDING_GROUPS,
  getWikiPage,
  type PageId,
} from '../data/wiki';

interface PorAclararPageProps {
  onNavigate: (page: PageId) => void;
}

export function PorAclararPage({ onNavigate }: PorAclararPageProps) {
  const page = getWikiPage('por-aclarar');
  let counter = 0;

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <p className="pending-lead">
          Estas son las {PENDING_COUNT} preguntas que siguen abiertas. Cada entrada resume lo que
          el texto ya dice o lo que el equipo ya aclaró, y anota las preguntas concretas que
          faltan. Las decisiones descartadas se conservan en la página de Reglas.
        </p>

        {PENDING_GROUPS.map((group) => (
          <section
            key={group.area}
            className="page-section pending-group"
            aria-labelledby={`pending-${group.area.replace(/\s+/g, '-').toLowerCase()}`}
          >
            <div className="page-section__head">
              <h2 id={`pending-${group.area.replace(/\s+/g, '-').toLowerCase()}`}>
                {group.area}
              </h2>
              <p className="page-section__lead">{group.intro}</p>
            </div>

            <ol className="pending-list" role="list">
              {group.items.map((item) => {
                counter += 1;
                const sourcePage = getWikiPage(item.source);
                return (
                  <li key={item.id} id={item.id} className="pending-item">
                    <div className="pending-item__head">
                      <div className="pending-item__title">
                        <span className="pending-item__num" aria-hidden="true">
                          {String(counter).padStart(2, '0')}
                        </span>
                        <h3>{item.title}</h3>
                      </div>
                      <WikiLink
                        page={item.source}
                        onNavigate={onNavigate}
                        className="pending-item__source"
                      >
                        Ver en {sourcePage.title}
                      </WikiLink>
                    </div>

                    <p className="pending-item__context">{item.context}</p>

                    <div className="pending-item__questions">
                      <p className="pending-item__label">Preguntas para el equipo</p>
                      <ul>
                        {item.questions.map((question) => (
                          <li key={question}>{question}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
