import { PageHead, PageNote } from '../components/WikiUI';
import {
  CLASS_LEVEL_NOTES,
  CLASS_LEVEL_ROWS,
  CLASS_LEVEL_SUMMARY,
  MONSTER_MONEY,
  MONSTER_MONEY_NOTE,
  MONSTER_SCALING,
  MONSTER_SCALING_NOTES,
  getWikiPage,
} from '../data/wiki';

export function MonstruosPage() {
  const page = getWikiPage('monstruos');

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <section className="page-section" aria-labelledby="monstruos-escalado">
          <div className="page-section__head">
            <h2 id="monstruos-escalado">Escalado por nivel</h2>
            <p className="page-section__lead">
              Porcentaje de vida y daño que gana una criatura con cada nivel, según su
              categoría.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table data-table--numbers" aria-labelledby="monstruos-escalado">
              <thead>
                <tr>
                  <th scope="col">Categoría</th>
                  <th scope="col">Vida por nivel</th>
                  <th scope="col">Daño por nivel</th>
                  <th scope="col">Tope de vida</th>
                </tr>
              </thead>
              <tbody>
                {MONSTER_SCALING.map((row) => (
                  <tr key={row.category}>
                    <th scope="row">{row.category}</th>
                    <td>{row.hp}</td>
                    <td>{row.damage}</td>
                    <td>{row.cap}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {MONSTER_SCALING_NOTES.map((note) => (
            <PageNote key={note.text} kind={note.kind}>
              {note.text}
            </PageNote>
          ))}
        </section>

        <section className="page-section" aria-labelledby="monstruos-dinero">
          <div className="page-section__head">
            <h2 id="monstruos-dinero">Dinero por categoría</h2>
            <p className="page-section__lead">
              Oro que suelta una criatura al ser derrotada, según su categoría.
            </p>
          </div>

          <div className="narrow-table">
            <div className="table-wrap">
              <table className="data-table" aria-labelledby="monstruos-dinero">
                <thead>
                  <tr>
                    <th scope="col">Categoría</th>
                    <th scope="col">Oro que suelta</th>
                  </tr>
                </thead>
                <tbody>
                  {MONSTER_MONEY.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PageNote kind="info">{MONSTER_MONEY_NOTE}</PageNote>
        </section>

        <section className="page-section" aria-labelledby="monstruos-clase">
          <div className="page-section__head">
            <h2 id="monstruos-clase">Nivel de clase y experiencia</h2>
            <p className="page-section__lead">
              El personaje tiene dos barras de experiencia: la de su nivel de personaje y la de
              su clase. La experiencia de clase se llena con la XP que sueltan los monstruos.
            </p>
          </div>

          <div className="split-grid">
            <div className="fact-box">
              <h3>Cómo funciona el nivel de clase</h3>
              <p>{CLASS_LEVEL_SUMMARY}</p>
            </div>

            <div className="table-block">
              <h3 id="tabla-xp-monstruos">XP que sueltan los monstruos</h3>
              <div className="table-wrap">
                <table className="data-table" aria-labelledby="tabla-xp-monstruos">
                  <thead>
                    <tr>
                      <th scope="col">Rareza</th>
                      <th scope="col">XP por criatura</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CLASS_LEVEL_ROWS.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        <td>{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {CLASS_LEVEL_NOTES.map((note) => (
            <PageNote key={note.text} kind={note.kind}>
              {note.text}
            </PageNote>
          ))}
        </section>
      </div>
    </div>
  );
}
