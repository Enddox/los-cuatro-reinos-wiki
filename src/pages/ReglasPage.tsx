import { PageHead, PageNote } from '../components/WikiUI';
import {
  COMBAT_CHANGES,
  DISCARDED_RULES,
  GENERAL_RULES,
  getWikiPage,
} from '../data/wiki';

export function ReglasPage() {
  const page = getWikiPage('reglas');

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <section className="page-section" aria-labelledby="reglas-generales">
          <div className="page-section__head">
            <h2 id="reglas-generales">Reglas generales</h2>
            <p className="page-section__lead">
              Reglas de partida vigentes anotadas por Danilo. Las que se descartaron se conservan
              aparte como registro.
            </p>
          </div>

          <ol className="rule-list" role="list">
            {GENERAL_RULES.map((rule) => (
              <li key={rule.number} className="rule-item">
                <span className="rule-item__num" aria-hidden="true">
                  {rule.number}
                </span>
                <div className="rule-item__body">
                  <p>{rule.text}</p>
                  {rule.note && <PageNote kind={rule.noteKind}>{rule.note}</PageNote>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="page-section" aria-labelledby="reglas-combate">
          <div className="page-section__head">
            <h2 id="reglas-combate">Cambios de combate</h2>
            <p className="page-section__lead">
              Ajustes de habilidades del equipo. «Cárcel de los magos» ya tiene aclarado cómo se
              usa; sus valores numéricos siguen pendientes en «Por aclarar».
            </p>
          </div>

          <div className="rule-list">
            {COMBAT_CHANGES.map((change) => (
              <article key={change.title} className="rule-item">
                <span className="rule-item__num" aria-hidden="true">
                  ✦
                </span>
                <div className="rule-item__body">
                  <h3>{change.title}</h3>
                  <p>{change.text}</p>
                  {change.clarification && (
                    <PageNote kind="team">{change.clarification}</PageNote>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section" aria-labelledby="reglas-descartadas">
          <div className="page-section__head">
            <h2 id="reglas-descartadas">Decisiones descartadas</h2>
            <p className="page-section__lead">
              Reglas que se quitaron durante la preproducción. Se dejan anotadas para que el
              equipo recuerde que ya no están vigentes.
            </p>
          </div>

          <ul className="discarded-list" role="list">
            {DISCARDED_RULES.map((rule) => (
              <li key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.reason}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
