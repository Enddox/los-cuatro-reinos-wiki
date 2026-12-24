import { useEffect, useRef } from 'react';
import { WIKI_PAGES, type PageId } from '../data/wiki';
import { ShuffleIcon } from './icons';
import { WikiLink } from './WikiLink';

interface HeaderProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
  onRandom: () => void;
}

export function Header({ page, onNavigate, onRandom }: HeaderProps) {
  const navRef = useRef<HTMLElement>(null);

  // En pantallas estrechas la barra de páginas se desplaza en horizontal:
  // mantiene visible la pestaña activa.
  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    const target = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    nav.scrollLeft = Math.max(0, target);
  }, [page]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <WikiLink page="inicio" onNavigate={onNavigate} className="brand">
          <span className="brand__seal" aria-hidden="true">
            IV
          </span>
          <span className="brand__text">
            <span className="brand__name">
              <span className="brand__name-long">Los Cuatro Reinos</span>
              <span className="brand__name-short">Los 4 Reinos</span>
            </span>
            <span className="brand__zone">Wiki de desarrollo</span>
          </span>
        </WikiLink>

        <button
          type="button"
          className="btn btn--ghost btn--sm header-random"
          onClick={onRandom}
          aria-label="Abrir una criatura al azar"
        >
          <ShuffleIcon size={16} />
          <span className="header-random__long">Criatura al azar</span>
          <span className="header-random__short" aria-hidden="true">
            Al azar
          </span>
        </button>
      </div>

      <nav className="wiki-nav" aria-label="Páginas de la wiki" ref={navRef}>
        <div className="container wiki-nav__inner">
          {WIKI_PAGES.map((item) => (
            <WikiLink
              key={item.id}
              page={item.id}
              onNavigate={onNavigate}
              className="wiki-nav__link"
              aria-current={page === item.id ? 'page' : undefined}
            >
              {item.label}
            </WikiLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
