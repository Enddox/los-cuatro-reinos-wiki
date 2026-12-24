import { ELEMENT_ORDER, RANK_ORDER } from '../data/meta';
import { MONSTERS } from '../data/monsters';
import { ArrowUpIcon } from './icons';

const ABILITY_COUNT = MONSTERS.reduce((total, monster) => total + monster.abilities.length, 0);

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__seal" aria-hidden="true">
            IV
          </span>
          <div>
            <p className="site-footer__name">Wiki de desarrollo de Los Cuatro Reinos</p>
            <p className="site-footer__note">
              Documentación interna del videojuego Los Cuatro Reinos. El desarrollo aún no ha
              comenzado; este tomo de criaturas parte de los manuscritos de Danilo y sirve para
              consultar lo ideado y decidir qué implementar. Las lagunas del original se marcan
              en cada artículo.
            </p>
          </div>
        </div>

        <div className="site-footer__meta">
          <p className="site-footer__counts">
            <span>{MONSTERS.length} ideas</span>
            <span>{RANK_ORDER.length} rangos</span>
            <span>{ELEMENT_ORDER.length} afinidades</span>
            <span>{ABILITY_COUNT} habilidades</span>
          </p>
          <a className="btn btn--text btn--sm" href="#inicio">
            <ArrowUpIcon size={15} />
            Volver al inicio
          </a>
        </div>
      </div>

      <div className="container site-footer__bottom">
        <span>Los Cuatro Reinos · Wiki de desarrollo</span>
        <span>Preproducción · Zonas volcánica-desértica y ártica</span>
      </div>
    </footer>
  );
}
