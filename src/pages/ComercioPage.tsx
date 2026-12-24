import { PageHead, PageNote } from '../components/WikiUI';
import {
  BUY_PRICES,
  DEATH_LOSSES,
  DEATH_LOSS_CLARIFY_NOTE,
  DEATH_LOSS_TEAM_NOTE,
  GEM_NOTE,
  GEM_SELL_PRICES,
  GUILD_NOTE,
  HOUSES_NOTE,
  INCOME_NOTE,
  PLOT_INCOMES,
  PLOT_PRICES,
  PRICE_DIRECTION_NOTE,
  REINO_INFO,
  SELL_PRICES,
  SELLER_UPGRADES,
  SELLER_UPGRADE_NOTE,
  SELLER_ROBBERY_NOTE,
  SERVICE_PRICES,
  getWikiPage,
  type PriceRow,
} from '../data/wiki';

interface PriceTableProps {
  id: string;
  title: string;
  rows: PriceRow[];
  priceLabel?: string;
  level?: 3 | 4;
}

function PriceTable({ id, title, rows, priceLabel = 'Precio', level = 3 }: PriceTableProps) {
  const Heading = level === 4 ? 'h4' : 'h3';

  return (
    <div className="table-block">
      <Heading id={id}>{title}</Heading>
      <div className="table-wrap">
        <table className="data-table" aria-labelledby={id}>
          <thead>
            <tr>
              <th scope="col">Concepto</th>
              <th scope="col">{priceLabel}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ComercioPage() {
  const page = getWikiPage('comercio');

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <section className="page-section" aria-labelledby="comercio-compra">
          <div className="page-section__head">
            <h2 id="comercio-compra">Precios de compra</h2>
            <p className="page-section__lead">
              Lo que cuesta aprovisionarse antes de salir de la zona.
            </p>
          </div>

          <div className="split-grid">
            <PriceTable id="tabla-compra" title="Objetos y suministros" rows={BUY_PRICES} />
            <PriceTable
              id="tabla-servicios"
              title="Servicios y otros costes"
              rows={SERVICE_PRICES}
            />
          </div>

          <PageNote kind="info">{PRICE_DIRECTION_NOTE}</PageNote>
        </section>

        <section className="page-section" aria-labelledby="comercio-venta">
          <div className="page-section__head">
            <h2 id="comercio-venta">Precios de venta</h2>
            <p className="page-section__lead">
              Lo que se obtiene al vender objetos y gemas.
            </p>
          </div>

          <div className="split-grid">
            <PriceTable
              id="tabla-venta-objetos"
              title="Objetos"
              rows={SELL_PRICES}
              priceLabel="Se vende por"
            />
            <PriceTable
              id="tabla-venta-gemas"
              title="Gemas"
              rows={GEM_SELL_PRICES}
              priceLabel="Se vende por"
            />
          </div>

          <PageNote kind="info">{GEM_NOTE}</PageNote>
        </section>

        <section className="page-section" aria-labelledby="comercio-parcelas">
          <div className="page-section__head">
            <h2 id="comercio-parcelas">Parcelas</h2>
            <p className="page-section__lead">
              Compra de propiedades y lo que cada una produce por turno de juego. Las casas
              sirven para reclutar NPC y tenerlos en reserva.
            </p>
          </div>

          <div className="split-grid split-grid--wide-left">
            <div className="stack">
              <PriceTable id="tabla-parcelas" title="Compra de parcelas" rows={PLOT_PRICES} />
              <PageNote kind="info">{HOUSES_NOTE}</PageNote>
              <PageNote kind="info">{GUILD_NOTE}</PageNote>
            </div>

            <div className="stack">
              <div className="table-block">
                <h3 id="tabla-ganancias">Ganancia por turno</h3>
                <div className="income-list" aria-labelledby="tabla-ganancias">
                  {PLOT_INCOMES.map((income) => (
                    <article key={income.name} className="income-item">
                      <h4>{income.name}</h4>
                      <ul>
                        {income.lines.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      {income.name === 'Tiendas' && (
                        <div className="seller-upgrades">
                          <p className="seller-upgrades__title">Mejora del vendedor</p>
                          <PriceTable
                            id="tabla-mejoras-vendedor"
                            title="Coste por nivel"
                            rows={SELLER_UPGRADES}
                            level={4}
                          />
                          <PageNote kind="info">{SELLER_UPGRADE_NOTE}</PageNote>
                          <PageNote kind="clarify">{SELLER_ROBBERY_NOTE}</PageNote>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </div>
              <PageNote kind="info">{INCOME_NOTE}</PageNote>
            </div>
          </div>
        </section>

        <section className="page-section" aria-labelledby="comercio-reino">
          <div className="page-section__head">
            <h2 id="comercio-reino">Reino</h2>
            <p className="page-section__lead">
              El Reino no es una parcela: es el título de rey de un reino. Las ganancias «por
              cada turno de juego» son de lo que ya es tuyo.
            </p>
          </div>

          <div className="split-grid">
            <div className="fact-box">
              <h3>Qué es el Reino</h3>
              <p>{REINO_INFO.text}</p>
            </div>
            <div className="fact-box">
              <h3>Ingresos como rey</h3>
              <ul className="fact-list">
                {REINO_INFO.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="page-section" aria-labelledby="comercio-muerte">
          <div className="page-section__head">
            <h2 id="comercio-muerte">Pérdida de oro al morir</h2>
            <p className="page-section__lead">
              Al morir se pierde un porcentaje del oro según el nivel del personaje. La tabla
              por nivel sustituye al 25 % fijo del manuscrito.
            </p>
          </div>

          <div className="narrow-table">
            <PriceTable
              id="tabla-muerte"
              title="Porcentaje de oro perdido"
              rows={DEATH_LOSSES}
              priceLabel="Oro perdido"
            />
          </div>

          <PageNote kind="team">{DEATH_LOSS_TEAM_NOTE}</PageNote>
          <PageNote kind="clarify">{DEATH_LOSS_CLARIFY_NOTE}</PageNote>
        </section>
      </div>
    </div>
  );
}
