import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import type { PageId } from '../data/wiki';
import { pageHref } from '../lib/urlState';

interface WikiLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  page: PageId;
  onNavigate: (page: PageId) => void;
  children: ReactNode;
}

/**
 * Enlace interno de la wiki: usa una URL real (se puede abrir en otra pestaña)
 * y, en un clic normal, cambia de página sin recargar.
 */
export function WikiLink({ page, onNavigate, children, onClick, ...rest }: WikiLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <a href={pageHref(page)} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
