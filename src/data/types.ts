export type RankId = 'comun' | 'raro' | 'epico' | 'alpha';

/** Zona del bestiario a la que pertenece la criatura. */
export type RegionId = 'volcanica-desertica' | 'artica';

/** Estado de una idea en el desarrollo del juego. */
export type ImplementationStatus =
  | 'idea'
  | 'pendiente'
  | 'en-desarrollo'
  | 'implementado';

export type ElementId =
  | 'tierra'
  | 'fuego'
  | 'veneno'
  | 'maldicion'
  | 'viento'
  | 'humo'
  | 'hielo';

export type EffectId =
  | 'quemadura'
  | 'veneno'
  | 'sangrado'
  | 'aturdimiento'
  | 'empuje'
  | 'petrificacion'
  | 'silencio'
  | 'miedo'
  | 'paralisis'
  | 'mareo'
  | 'invocacion'
  | 'curacion'
  | 'defensa'
  | 'inmunidad'
  | 'movilidad'
  | 'mejora'
  | 'penalizacion'
  | 'area'
  | 'maldicion'
  | 'perforacion'
  | 'inmovilizacion'
  | 'ceguera'
  | 'congelacion'
  | 'sueno'
  | 'invisibilidad'
  | 'robo'
  | 'hipnosis';

export type DropTier = 'comun' | 'raro' | 'epico' | 'drop';

export interface InitialDefenseRow {
  range: string;
  value: string;
}

export interface Ability {
  name: string;
  /** Turnos de cooldown de la habilidad. `null` cuando el manuscrito no indica un número. */
  cooldown: number | null;
  description: string;
  effects: EffectId[];
  /** Habilidad pasiva: no tiene cooldown ni se lanza como acción. */
  passive?: boolean;
}

export interface Drop {
  /** `drop` marca los botines cuyo nivel no aparece en el manuscrito. */
  tier: DropTier;
  name: string;
}

export interface StatusMeta {
  id: ImplementationStatus;
  label: string;
  longLabel: string;
  color: string;
  description: string;
}

export interface Monster {
  id: string;
  /** Número de artículo dentro de su rango (1–10). */
  number: number;
  name: string;
  rank: RankId;
  region: RegionId;
  status: ImplementationStatus;
  elements: ElementId[];
  tagline: string;
  lore: string;
  abilities: Ability[];
  drops: Drop[];
  size: string | null;
  habitat: string | null;
  traits: string[];
  related: string[];
  /** Debilidades indicadas en el manuscrito (solo las criaturas que las traen). */
  weaknesses?: string[];
  /** Defensa inicial por nivel (Mamut invernal). */
  initialDefense?: InitialDefenseRow[];
}

export interface RegionMeta {
  id: RegionId;
  label: string;
  color: string;
}

export interface RankMeta {
  id: RankId;
  label: string;
  plural: string;
  numeral: string;
  order: number;
  color: string;
  description: string;
}

export interface ElementMeta {
  id: ElementId;
  label: string;
  color: string;
}

export interface EffectMeta {
  id: EffectId;
  label: string;
}

export interface DropTierMeta {
  id: DropTier;
  label: string;
  color: string;
}
