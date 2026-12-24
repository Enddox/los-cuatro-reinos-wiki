import type { CSSProperties } from 'react';
import { DROP_TIERS, ELEMENTS, RANKS, STATUSES } from '../data/meta';
import type {
  DropTier,
  ElementId,
  ImplementationStatus,
  RankId,
} from '../data/types';

interface BadgeProps {
  className?: string;
}

/** Marca de rango sin iconos: número romano y nombre. */
export function RankBadge({ rank, className }: BadgeProps & { rank: RankId }) {
  const meta = RANKS[rank];
  return (
    <span
      className={className ? `rank-badge ${className}` : 'rank-badge'}
      style={{ '--badge-color': meta.color } as CSSProperties}
    >
      <span className="rank-badge__mark" aria-hidden="true">
        {meta.numeral}
      </span>
      <span>{meta.label}</span>
    </span>
  );
}

/** Afinidad escrita, con un punto de color como única marca visual. */
export function ElementTag({ element, className }: BadgeProps & { element: ElementId }) {
  const meta = ELEMENTS[element];
  return (
    <span
      className={className ? `element-tag ${className}` : 'element-tag'}
      style={{ '--tag-color': meta.color } as CSSProperties}
    >
      {meta.label}
    </span>
  );
}

/** Estado de desarrollo de una criatura: idea, pendiente, en desarrollo o implementada. */
export function StatusBadge({
  status,
  compact = false,
  className,
}: BadgeProps & { status: ImplementationStatus; compact?: boolean }) {
  const meta = STATUSES[status];
  return (
    <span
      className={className ? `status-badge ${className}` : 'status-badge'}
      style={{ '--status-color': meta.color } as CSSProperties}
      title={meta.description}
    >
      <span className="status-badge__dot" aria-hidden="true" />
      <span>{compact ? meta.label : meta.longLabel}</span>
    </span>
  );
}

export function DropTierBadge({ tier, className }: BadgeProps & { tier: DropTier }) {
  const meta = DROP_TIERS[tier];
  return (
    <span
      className={className ? `tier-badge ${className}` : 'tier-badge'}
      style={{ '--tier-color': meta.color } as CSSProperties}
      title={tier === 'drop' ? 'El manuscrito no indica el nivel de rareza de este botín' : undefined}
    >
      {meta.label}
    </span>
  );
}
