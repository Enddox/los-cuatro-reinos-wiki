import { PageHead, PageNote } from '../components/WikiUI';
import {
  CHAOS_ITEMS,
  HARMONY_ITEMS,
  SPECIAL_ITEM_NOTES,
  getWikiPage,
  type SpecialItem,
} from '../data/wiki';

function ItemCard({ item, tone }: { item: SpecialItem; tone: 'harmony' | 'chaos' }) {
  return (
    <article className={`item-card item-card--${tone}`}>
      <div className="item-card__head">
        <h3>{item.name}</h3>
        <span className="item-card__cost">{item.cost}</span>
      </div>
      <p className="item-card__desc">{item.description}</p>
      <ul className="pill-list" aria-label="Efectos y estadísticas">
        {item.stats.map((stat) => (
          <li key={stat}>{stat}</li>
        ))}
      </ul>
      {item.upgrade && <p className="item-card__upgrade">{item.upgrade}</p>}
    </article>
  );
}

export function ArmoniaCaosPage() {
  const page = getWikiPage('armonia-caos');

  return (
    <div className="page">
      <PageHead page={page} />

      <div className="container page__body">
        <section className="page-section" aria-labelledby="objetos-armonia">
          <div className="page-section__head">
            <h2 id="objetos-armonia">Armonía</h2>
            <p className="page-section__lead">
              Objetos de la senda de la luz. La espada y la armadura celestiales no se pueden
              mejorar; el medallón sí.
            </p>
          </div>
          <div className="item-grid">
            {HARMONY_ITEMS.map((item) => (
              <ItemCard key={item.id} item={item} tone="harmony" />
            ))}
          </div>
        </section>

        <section className="page-section" aria-labelledby="objetos-caos">
          <div className="page-section__head">
            <h2 id="objetos-caos">Caos</h2>
            <p className="page-section__lead">
              Objetos de la senda oscura. La espada del caos no se puede mejorar; el medallón
              sí.
            </p>
          </div>
          <div className="item-grid">
            {CHAOS_ITEMS.map((item) => (
              <ItemCard key={item.id} item={item} tone="chaos" />
            ))}
          </div>
        </section>

        <section className="page-section" aria-label="Notas sobre los objetos">
          {SPECIAL_ITEM_NOTES.map((note) => (
            <PageNote key={note.text} kind={note.kind}>
              {note.text}
            </PageNote>
          ))}
        </section>
      </div>
    </div>
  );
}
