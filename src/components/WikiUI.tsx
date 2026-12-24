import type { ReactNode } from 'react';
import type { NoteKind, WikiPageMeta } from '../data/wiki';

const NOTE_LABELS: Record<NoteKind, string> = {
  info: 'Nota de edición',
  clarify: 'Por aclarar',
  team: 'Aclaración del equipo',
};

interface PageHeadProps {
  page: WikiPageMeta;
  lead?: string;
}

/** Cabecera de una página de la wiki, con su único h1. */
export function PageHead({ page, lead }: PageHeadProps) {
  return (
    <header className="page-head">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow__rule" aria-hidden="true" />
          Sección {page.numeral} · {page.eyebrow}
        </p>
        <h1>{page.title}</h1>
        <div className="page-head__foot">
          <p className="page-head__lead">{lead ?? page.description}</p>
          <p className="page-head__meta">{page.meta}</p>
        </div>
      </div>
    </header>
  );
}

/** Nota editorial: aclaración del equipo, duda pendiente o comentario de edición. */
export function PageNote({ kind = 'info', children }: { kind?: NoteKind; children: ReactNode }) {
  return (
    <div className={`page-note page-note--${kind}`} role="note">
      <strong>{NOTE_LABELS[kind]}</strong>
      <span>{children}</span>
    </div>
  );
}
