import { PageHead, PageNote } from '../components/WikiUI';
import {
  ARMOR_REDUCTION,
  EQUIPMENT_NOTES,
  EQUIPMENT_PRICES,
  getWikiPage,
} from '../data/wiki';

export function EquipamientoPage() {
  const page = getWikiPage('equipamiento');

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <section className="page-section" aria-labelledby="equipo-precios">
          <div className="page-section__head">
            <h2 id="equipo-precios">Precios de compra</h2>
            <p className="page-section__lead">
              Coste del equipamiento según su rareza. Los precios de venta no aparecen en el
              manuscrito.
            </p>
          </div>

          <div className="narrow-table">
            <div className="table-block">
              <h3 id="tabla-precios-equipo">Equipamiento</h3>
              <div className="table-wrap">
                <table className="data-table" aria-labelledby="tabla-precios-equipo">
                  <thead>
                    <tr>
                      <th scope="col">Rareza</th>
                      <th scope="col">Precio de compra</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EQUIPMENT_PRICES.map((row) => (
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
        </section>

        <section className="page-section" aria-labelledby="equipo-armaduras">
          <div className="page-section__head">
            <h2 id="equipo-armaduras">Armaduras: reducción de daño</h2>
            <p className="page-section__lead">
              Propuesta de cambio: las armaduras dejan de restar una cantidad fija de daño y
              pasan a reducir un porcentaje. La tabla muestra el porcentaje de reducción por
              pieza y rareza.
            </p>
          </div>

          <div className="table-wrap">
            <table className="data-table data-table--armor" aria-labelledby="equipo-armaduras">
              <thead>
                <tr>
                  <th scope="col">Pieza</th>
                  <th scope="col">Común</th>
                  <th scope="col">Raro</th>
                  <th scope="col">Épico</th>
                </tr>
              </thead>
              <tbody>
                {ARMOR_REDUCTION.map((row) => (
                  <tr key={row.piece}>
                    <th scope="row">{row.piece}</th>
                    <td>{row.comun}</td>
                    <td>{row.raro}</td>
                    <td>{row.epico}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {EQUIPMENT_NOTES.map((note) => (
            <PageNote key={note.text} kind={note.kind}>
              {note.text}
            </PageNote>
          ))}
        </section>
      </div>
    </div>
  );
}
