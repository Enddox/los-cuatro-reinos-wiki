import type {
  DropTier,
  DropTierMeta,
  EffectId,
  EffectMeta,
  ElementId,
  ElementMeta,
  ImplementationStatus,
  RankId,
  RankMeta,
  RegionId,
  RegionMeta,
  StatusMeta,
} from './types';

export const REGION_ORDER: readonly RegionId[] = ['volcanica-desertica', 'artica'];

export const REGIONS: Record<RegionId, RegionMeta> = {
  'volcanica-desertica': {
    id: 'volcanica-desertica',
    label: 'Volcánica-desértica',
    color: '#d99f68',
  },
  artica: {
    id: 'artica',
    label: 'Ártica',
    color: '#9ec9e6',
  },
};

export const RANK_ORDER: readonly RankId[] = ['comun', 'raro', 'epico', 'alpha'];

export const RANKS: Record<RankId, RankMeta> = {
  comun: {
    id: 'comun',
    label: 'Común',
    plural: 'Comunes',
    numeral: 'I',
    order: 0,
    color: '#8fae8b',
    description: 'Criaturas frecuentes en dunas, roquedales y zonas de lava.',
  },
  raro: {
    id: 'raro',
    label: 'Raro',
    plural: 'Raros',
    numeral: 'II',
    order: 1,
    color: '#82b5d8',
    description: 'Especies menos comunes, muchas con invocaciones o maldiciones.',
  },
  epico: {
    id: 'epico',
    label: 'Épico',
    plural: 'Épicos',
    numeral: 'III',
    order: 2,
    color: '#b7a0e2',
    description: 'Bestias poderosas que dominan volcanes, desiertos y ruinas.',
  },
  alpha: {
    id: 'alpha',
    label: 'Alpha',
    plural: 'Alphas',
    numeral: 'IV',
    order: 3,
    color: '#d99f68',
    description: 'Las diez criaturas más poderosas del tomo.',
  },
};

/**
 * Estados de desarrollo. Todo el catálogo empieza como «idea» porque el juego
 * aún no ha comenzado a desarrollarse; al avanzar se cambia `status` en cada
 * criatura de `monsters.ts`.
 */
export const STATUS_ORDER: readonly ImplementationStatus[] = [
  'idea',
  'pendiente',
  'en-desarrollo',
  'implementado',
];

export const STATUSES: Record<ImplementationStatus, StatusMeta> = {
  idea: {
    id: 'idea',
    label: 'Idea',
    longLabel: 'Idea sin implementar',
    color: '#d6a25c',
    description:
      'Anotada como idea. El desarrollo del juego aún no ha comenzado, así que todavía no se ha decidido si se implementará.',
  },
  pendiente: {
    id: 'pendiente',
    label: 'Pendiente',
    longLabel: 'Pendiente de implementar',
    color: '#82b5d8',
    description: 'Aprobada para implementar. Todavía no tiene código ni datos cerrados.',
  },
  'en-desarrollo': {
    id: 'en-desarrollo',
    label: 'En desarrollo',
    longLabel: 'En desarrollo',
    color: '#b7a0e2',
    description: 'En implementación. Puede cambiar mientras se programa.',
  },
  implementado: {
    id: 'implementado',
    label: 'Implementado',
    longLabel: 'Implementado',
    color: '#8ec184',
    description: 'Ya existe en el juego y se puede consultar en el proyecto.',
  },
};

export const ELEMENT_ORDER: readonly ElementId[] = [
  'tierra',
  'fuego',
  'veneno',
  'maldicion',
  'viento',
  'humo',
  'hielo',
];

export const ELEMENTS: Record<ElementId, ElementMeta> = {
  tierra: { id: 'tierra', label: 'Tierra', color: '#c99a6c' },
  fuego: { id: 'fuego', label: 'Fuego', color: '#e08a6a' },
  veneno: { id: 'veneno', label: 'Veneno', color: '#9bbf78' },
  maldicion: { id: 'maldicion', label: 'Maldición', color: '#6cc0b1' },
  viento: { id: 'viento', label: 'Viento', color: '#8fbad8' },
  humo: { id: 'humo', label: 'Humo', color: '#b3a2c2' },
  hielo: { id: 'hielo', label: 'Hielo', color: '#9ec9e6' },
};

export const EFFECTS: Record<EffectId, EffectMeta> = {
  quemadura: { id: 'quemadura', label: 'Quemadura' },
  veneno: { id: 'veneno', label: 'Veneno' },
  sangrado: { id: 'sangrado', label: 'Sangrado' },
  aturdimiento: { id: 'aturdimiento', label: 'Aturdimiento' },
  empuje: { id: 'empuje', label: 'Empuje' },
  petrificacion: { id: 'petrificacion', label: 'Petrificación' },
  silencio: { id: 'silencio', label: 'Silencio' },
  miedo: { id: 'miedo', label: 'Miedo' },
  paralisis: { id: 'paralisis', label: 'Parálisis' },
  mareo: { id: 'mareo', label: 'Mareo' },
  invocacion: { id: 'invocacion', label: 'Invocación' },
  curacion: { id: 'curacion', label: 'Curación' },
  defensa: { id: 'defensa', label: 'Defensa' },
  inmunidad: { id: 'inmunidad', label: 'Inmunidad' },
  movilidad: { id: 'movilidad', label: 'Movilidad' },
  mejora: { id: 'mejora', label: 'Mejora' },
  penalizacion: { id: 'penalizacion', label: 'Penalización' },
  area: { id: 'area', label: 'Área' },
  maldicion: { id: 'maldicion', label: 'Maldición' },
  perforacion: { id: 'perforacion', label: 'Perfora defensa' },
  inmovilizacion: { id: 'inmovilizacion', label: 'Inmovilización' },
  ceguera: { id: 'ceguera', label: 'Sin visión' },
  congelacion: { id: 'congelacion', label: 'Congelación' },
  sueno: { id: 'sueno', label: 'Sueño' },
  invisibilidad: { id: 'invisibilidad', label: 'Invisibilidad' },
  robo: { id: 'robo', label: 'Robo' },
  hipnosis: { id: 'hipnosis', label: 'Hipnosis' },
};

export const DROP_TIERS: Record<DropTier, DropTierMeta> = {
  comun: { id: 'comun', label: 'Común', color: '#8fae8b' },
  raro: { id: 'raro', label: 'Raro', color: '#82b5d8' },
  epico: { id: 'epico', label: 'Épico', color: '#b7a0e2' },
  drop: { id: 'drop', label: 'Drop', color: '#b39a76' },
};

