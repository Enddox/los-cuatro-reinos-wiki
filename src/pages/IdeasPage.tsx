import { PageHead, PageNote } from '../components/WikiUI';
import {
  CLASS_MUSIC,
  GAME_IDEAS,
  IDEA_NOTES,
  SUDDEN_IDEAS,
  getWikiPage,
} from '../data/wiki';

export function IdeasPage() {
  const page = getWikiPage('ideas');

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <section className="page-section" aria-labelledby="ideas-juego">
          <div className="page-section__head">
            <h2 id="ideas-juego">Ideas del juego</h2>
            <p className="page-section__lead">
              Lista anotada por Gabo. Solo «Debilidades de cada clase» está marcada como hecha;
              el resto son ideas pendientes de decidir o implementar.
            </p>
          </div>

          <ol className="idea-list" role="list">
            {GAME_IDEAS.map((idea) => (
              <li key={idea.number} className="idea-item">
                <span className="idea-item__num" aria-hidden="true">
                  {String(idea.number).padStart(2, '0')}
                </span>
                <div className="idea-item__body">
                  <h3>{idea.title}</h3>
                  {idea.detail && <p>{idea.detail}</p>}
                </div>
                <span className={`status-badge idea-badge idea-badge--${idea.status}`}>
                  <span className="status-badge__dot" aria-hidden="true" />
                  {idea.status === 'hecho' ? 'Hecho' : 'Idea'}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="page-section" aria-labelledby="ideas-repentinas">
          <div className="page-section__head">
            <h2 id="ideas-repentinas">Ideas repentinas</h2>
            <p className="page-section__lead">
              Propuestas sueltas de combate, equilibrio y recursos.
            </p>
          </div>

          <div className="sudden-grid">
            {SUDDEN_IDEAS.map((idea) => (
              <article key={idea.title} className="fact-box">
                <h3>{idea.title}</h3>
                <p>{idea.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section" aria-labelledby="ideas-musica">
          <div className="page-section__head">
            <h2 id="ideas-musica">Música para las clases</h2>
            <p className="page-section__lead">
              Canciones pensadas para las peleas en las que se consigue cada clase.
            </p>
          </div>

          <div className="music-list">
            {CLASS_MUSIC.map((cue) => (
              <article key={cue.className} className="music-item">
                <div className="music-item__head">
                  <span className="music-item__class">{cue.className}</span>
                  <h3>
                    «{cue.song}»
                    {cue.artist && <span className="music-item__artist"> · {cue.artist}</span>}
                  </h3>
                </div>
                <p>{cue.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section" aria-label="Notas sobre las ideas">
          {IDEA_NOTES.map((note) => (
            <PageNote key={note.text} kind={note.kind}>
              {note.text}
            </PageNote>
          ))}
        </section>
      </div>
    </div>
  );
}
