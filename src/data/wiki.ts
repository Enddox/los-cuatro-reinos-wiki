/**
 * Contenido de las páginas de la wiki de desarrollo.
 * Proviene de los mensajes crudos del equipo (Danilo y Gabo), corregido con
 * `humanizer`. Las cifras y mecánicas se conservan; las dudas se marcan como
 * «Por aclarar» en lugar de resolverse por cuenta propia.
 */

export type PageId =
  | 'inicio'
  | 'criaturas'
  | 'reglas'
  | 'comercio'
  | 'equipamiento'
  | 'armonia-caos'
  | 'monstruos'
  | 'ideas'
  | 'por-aclarar';

export interface WikiPageMeta {
  id: PageId;
  label: string;
  title: string;
  numeral: string;
  eyebrow: string;
  description: string;
  meta: string;
}

export const WIKI_PAGES: WikiPageMeta[] = [
  {
    id: 'inicio',
    label: 'Inicio',
    title: 'Portada',
    numeral: '',
    eyebrow: 'Wiki de desarrollo',
    description: 'Portada de la wiki interna de Los Cuatro Reinos.',
    meta: '',
  },
  {
    id: 'criaturas',
    label: 'Criaturas',
    title: 'Criaturas',
    numeral: 'I',
    eyebrow: 'Zonas volcánica-desértica y ártica',
    description:
      'Ochenta criaturas pensadas para las zonas volcánica-desértica y ártica, con su estado de desarrollo y su artículo completo.',
    meta: '80 ideas · 0 implementadas',
  },
  {
    id: 'reglas',
    label: 'Reglas',
    title: 'Reglas',
    numeral: 'II',
    eyebrow: 'Sistema de juego',
    description:
      'Reglas generales vigentes, decisiones descartadas y el cambio propuesto para «Cárcel de los magos».',
    meta: '3 reglas · 1 cambio de combate',
  },
  {
    id: 'comercio',
    label: 'Comercio',
    title: 'Comercio',
    numeral: 'III',
    eyebrow: 'Economía',
    description:
      'Precios de compra y venta, servicios, parcelas, casas, reino, ganancias por turno y pérdida de oro al morir.',
    meta: 'Compra · venta · parcelas · reino · muerte',
  },
  {
    id: 'equipamiento',
    label: 'Equipamiento',
    title: 'Equipamiento',
    numeral: 'IV',
    eyebrow: 'Equipo y objetos',
    description:
      'Precios de compra del equipamiento y la propuesta de armaduras con reducción porcentual de daño.',
    meta: '4 rarezas · 7 piezas de armadura',
  },
  {
    id: 'armonia-caos',
    label: 'Armonía y caos',
    title: 'Armonía y caos',
    numeral: 'V',
    eyebrow: 'Objetos especiales',
    description:
      'Ocho objetos canjeables por puntos: medallones, monturas, espadas y armaduras de cada senda.',
    meta: '8 objetos · 2 sendas',
  },
  {
    id: 'monstruos',
    label: 'Monstruos',
    title: 'Monstruos',
    numeral: 'VI',
    eyebrow: 'Criaturas y recompensas',
    description:
      'Escalado de vida y daño por nivel, dinero por categoría y experiencia de monstruos y de clase.',
    meta: '3 bloques de datos',
  },
  {
    id: 'ideas',
    label: 'Ideas',
    title: 'Ideas',
    numeral: 'VII',
    eyebrow: 'Backlog del equipo',
    description:
      'Quince ideas del juego, ideas repentinas y música pensada para las batallas de clase.',
    meta: '1 hecha · 14 ideas',
  },
  {
    id: 'por-aclarar',
    label: 'Por aclarar',
    title: 'Por aclarar',
    numeral: 'VIII',
    eyebrow: 'Preguntas abiertas',
    description:
      'Lo que el equipo todavía debe decidir antes de implementar. Cada entrada resume lo que ya está decidido y las preguntas concretas.',
    meta: '18 preguntas abiertas',
  },
];

export const WIKI_CONTENT_PAGES: WikiPageMeta[] = WIKI_PAGES.filter(
  (page) => page.id !== 'inicio',
);

export function getWikiPage(id: PageId): WikiPageMeta {
  const page = WIKI_PAGES.find((item) => item.id === id);
  if (!page) throw new Error(`Página desconocida: ${id}`);
  return page;
}

export type NoteKind = 'info' | 'clarify' | 'team';

export interface NoteItem {
  kind: NoteKind;
  text: string;
}

/* ── Reglas ─────────────────────────────────────────────────────────────── */

export interface RuleItem {
  number: number;
  text: string;
  note?: string;
  noteKind?: NoteKind;
}

export const GENERAL_RULES: RuleItem[] = [
  {
    number: 1,
    text: 'No se puede defender y empujar.',
  },
  {
    number: 2,
    text: 'El dado se lanza en una zona limpia.',
  },
  {
    number: 3,
    text: 'Solo se puede pedir pociones a aventureros y vendedores una vez por jugada.',
  },
];

export interface DiscardedRule {
  title: string;
  reason: string;
}

export const DISCARDED_RULES: DiscardedRule[] = [
  {
    title: 'Revisar una cosa dos veces',
    reason: 'Descartada por el equipo.',
  },
  {
    title: 'Usar el Abismo una vez cada 10 niveles',
    reason: 'Descartada. El Abismo se retira del juego por ahora.',
  },
  {
    title: 'Modificador de Intimidación y Carisma al pedir pociones',
    reason:
      'Descartado. Se mantiene solo la regla base: pedir pociones a aventureros y vendedores una vez por jugada.',
  },
];

export interface CombatChange {
  title: string;
  text: string;
  clarification?: string;
}

export const COMBAT_CHANGES: CombatChange[] = [
  {
    title: 'Cárcel de los magos',
    text: 'Antes era una habilidad que se lanzaba; ahora puedes lanzarla al enemigo durante tu turno o usarla como contraataque cuando el enemigo te ataca, siempre que esté dentro del rango de la habilidad.',
    clarification:
      'Puede usarse de varias formas: mientras es tu turno y cuando alguien te ataca y el enemigo está en rango de tu habilidad.',
  },
];

/* ── Comercio ───────────────────────────────────────────────────────────── */

export interface PriceRow {
  label: string;
  value: string;
}

export const BUY_PRICES: PriceRow[] = [
  { label: 'Mapa de la zona', value: '1 000 oro' },
  { label: 'Objetos comunes', value: '300–400 oro' },
  { label: 'Objetos raros', value: '800–1 000 oro' },
  { label: 'Objetos épicos', value: '1 500–2 000 oro' },
  { label: 'Poción del 25 %', value: '1 200 oro cada una' },
  { label: 'Poción del 50 %', value: '4 000 oro cada una' },
  { label: 'Plumas de fénix', value: '10 000 oro' },
  { label: 'Lingote de oro', value: '500 oro' },
  { label: 'Objetos de oro', value: '300 oro' },
  { label: 'Canoa', value: '400 oro' },
  { label: 'Barco', value: '1 500 oro' },
];

export const SERVICE_PRICES: PriceRow[] = [
  { label: 'Taberna', value: '300–600 oro' },
  { label: 'Carroza', value: '300 oro por pueblo' },
  { label: 'Contratar', value: '2 000–4 000 oro' },
  { label: 'Soborno', value: '15 000–20 000 oro' },
  { label: 'Impuestos', value: '3 000–10 000 oro' },
];

export const SELL_PRICES: PriceRow[] = [
  { label: 'Objetos comunes', value: '100–300 oro' },
  { label: 'Objetos raros', value: '400–600 oro' },
  { label: 'Objetos épicos', value: '600–1 000 oro' },
];

export const GEM_SELL_PRICES: PriceRow[] = [
  { label: 'Ruby', value: '400–500 oro' },
  { label: 'Safiro', value: '600–800 oro' },
  { label: 'Esmeralda', value: '900–1 000 oro' },
  { label: 'Perla', value: '1 000–1 100 oro' },
  { label: 'Lapislázuli', value: '1 200–1 300 oro' },
  { label: 'Amatista', value: '1 400–1 500 oro' },
  { label: 'Diamante', value: '1 700–1 750 oro' },
];

export const PLOT_PRICES: PriceRow[] = [
  { label: 'Tiendas', value: '12 000 oro' },
  { label: 'Casas', value: '15 000 oro' },
  { label: 'Gremios', value: '20 000 oro' },
];

export const GUILD_NOTE =
  'Los gremios se crean para generar aliados. Para crearlos hay que derrotar y conquistar a sus líderes, entre ellos ladrones, asesinos, cazadores, berserkers, paladines, samuráis, etc.';

export const HOUSES_NOTE =
  'Las casas sirven para reclutar NPC del mundo y alojarlos allí como reserva, para cuando no quieras tenerlos en tu party. El original no indica que generen oro por turno.';

export interface PlotIncome {
  name: string;
  lines: string[];
  note?: string;
  noteKind?: NoteKind;
}

export const PLOT_INCOMES: PlotIncome[] = [
  {
    name: 'Gremios',
    lines: [
      '5 000 oro por cada turno de juego.',
      'Permiten conseguir las clases del tipo de gremio.',
    ],
  },
  {
    name: 'Tiendas',
    lines: [
      '3 000 oro por cada turno de juego.',
      'Suman lo que compre un jugador en la tienda de la zona.',
      'El vendedor se puede mejorar para que sea menos propenso a ser robado.',
    ],
  },
];

export const INCOME_NOTE =
  'Las ganancias «por cada turno de juego» son de cosas que ya son tuyas y te generan oro en cada turno.';

export const REINO_INFO = {
  title: 'Reino',
  text: 'El Reino no es una parcela: se refiere a cuando el personaje llega a ser rey de un reino. Solo se puede ser rey de un reino al mismo tiempo.',
  lines: [
    '50 000 oro por cada turno de juego.',
    'Un 20 % de cada venta realizada en las tiendas.',
  ],
};

export const SELLER_UPGRADES: PriceRow[] = [
  { label: 'Nivel 1', value: '10 000 oro' },
  { label: 'Nivel 2', value: '20 000 oro' },
  { label: 'Nivel 3', value: '30 000 oro' },
  { label: 'Nivel 4', value: '40 000 oro' },
];

export const SELLER_UPGRADE_NOTE =
  'Cada nivel reduce la probabilidad de que roben al vendedor. Ejemplo del original: a nivel 4, el vendedor puede derrotar a jugadores de nivel 50.';

export const SELLER_ROBBERY_NOTE =
  'El original no concreta las probabilidades de robo de cada nivel ni cómo se resuelve un intento de robo. Está anotado en «Por aclarar».';

export const DEATH_LOSSES: PriceRow[] = [
  { label: 'Nivel 1–10', value: '20 %' },
  { label: 'Nivel 10–20', value: '25 %' },
  { label: 'Nivel 20–30', value: '30 %' },
  { label: 'Nivel 30–40', value: '40 %' },
  { label: 'Nivel 40–50', value: '50 %' },
];

export const PRICE_DIRECTION_NOTE =
  'Los precios sin la etiqueta «al vender» se muestran como precios de compra, según la aclaración del equipo. El precio del equipamiento está en su propia página.';

export const GEM_NOTE =
  'El original solo escribe «al vender» en algunas gemas; se aplica el mismo criterio a toda la lista de gemas.';

export const DEATH_LOSS_TEAM_NOTE =
  'El equipo aclaró que la pérdida de oro al morir sigue la tabla por nivel y sustituye al 25 % fijo que aparece en el manuscrito.';

export const DEATH_LOSS_CLARIFY_NOTE =
  'Los límites 10, 20, 30 y 40 aparecen en dos tramos de la tabla de pérdida por nivel; falta concretar a cuál pertenece el nivel exacto.';

/* ── Equipamiento ───────────────────────────────────────────────────────── */

export const EQUIPMENT_PRICES: PriceRow[] = [
  { label: 'Común', value: '200–400 oro' },
  { label: 'Raro', value: '500–1 000 oro' },
  { label: 'Épico', value: '2 000–4 000 oro' },
  { label: 'Legendario', value: '30 000–50 000 oro' },
];

export interface ArmorRow {
  piece: string;
  comun: string;
  raro: string;
  epico: string;
}

export const ARMOR_REDUCTION: ArmorRow[] = [
  { piece: 'Casco', comun: '1–5 %', raro: '5–7,5 %', epico: '7,25–10 %' },
  { piece: 'Pechera', comun: '1–5 %', raro: '5–7,5 %', epico: '7,25–10 %' },
  { piece: 'Chalecos', comun: '1–3 %', raro: '3–4,75 %', epico: '4,75–8,75 %' },
  { piece: 'Pantalones', comun: '1–5 %', raro: '5–7,5 %', epico: '7,25–10 %' },
  { piece: 'Botas de armadura', comun: '1–5 %', raro: '5–7,25 %', epico: '7,25–10 %' },
  { piece: 'Botas de cuero', comun: '1–3 %', raro: '3–4,75 %', epico: '4,75–8,75 %' },
  { piece: 'Brazaletes', comun: '1–5 %', raro: '5–7,25 %', epico: '7,25–10 %' },
];

export const EQUIPMENT_NOTES: NoteItem[] = [
  {
    kind: 'info',
    text: 'Cambio propuesto: las armaduras pasan de reducir una cantidad fija de daño a aplicar un porcentaje de reducción. El equipo indica que estos números pueden cambiar después de probarlos en el juego.',
  },
  {
    kind: 'info',
    text: 'La tabla original solo incluye armaduras comunes, raras y épicas; no hay valores para legendarias.',
  },
];

/* ── Armonía y caos ─────────────────────────────────────────────────────── */

export interface SpecialItem {
  id: string;
  name: string;
  cost: string;
  description: string;
  stats: string[];
  /** Solo se muestra cuando el original indica algo sobre mejoras. */
  upgrade?: string;
}

export const HARMONY_ITEMS: SpecialItem[] = [
  {
    id: 'medallon-armonia',
    name: 'Medallón de armonía',
    cost: '50 pts',
    description: 'Aumenta 5 puntos de armonía.',
    stats: ['+5 puntos de armonía'],
    upgrade: 'Se puede mejorar',
  },
  {
    id: 'halcon-celestial',
    name: 'Montura de halcón celestial',
    cost: '300 pts',
    description:
      'Halcón gigante de apariencia divina. Su tonalidad cambia según la intensidad de la luz del sol. Permite cambiar de zona con rapidez.',
    stats: ['Cambio rápido de zona'],
  },
  {
    id: 'espada-celestial',
    name: 'Espada celestial',
    cost: '800 pts',
    description:
      'Espada que arde con la intensidad de la luz y cambia al estilo de su portador. Aumenta el daño un 40 % y produce quemadura; hace el doble de daño a los seres oscuros.',
    stats: ['Daño 180', '+40 % de daño', 'Quemadura', 'Doble daño contra seres oscuros'],
    upgrade: 'No se puede mejorar',
  },
  {
    id: 'armadura-celestial',
    name: 'Armadura celestial',
    cost: '800 pts',
    description:
      'Brilla con una intensidad y un color que varían según el espíritu de su portador. Otorga inmunidad a la corrupción y un 15 % de regeneración de vida cada 2 turnos.',
    stats: ['Defensa 50', 'Inmunidad a la corrupción', 'Regeneración: 15 % cada 2 turnos'],
    upgrade: 'No se puede mejorar',
  },
];

export const CHAOS_ITEMS: SpecialItem[] = [
  {
    id: 'medallon-caos',
    name: 'Medallón del caos',
    cost: '50 pts',
    description: 'Aumenta 5 puntos de caos.',
    stats: ['+5 puntos de caos'],
    upgrade: 'Se puede mejorar',
  },
  {
    id: 'cuervo-espectral',
    name: 'Montura de cuervo espectral',
    cost: '300 pts',
    description:
      'Cuervo gigante con plumas en las que se ve el cosmos. Permite cambiar de zona cuando quieras.',
    stats: ['Cambio de zona libre'],
  },
  {
    id: 'espada-caos',
    name: 'Espada del caos',
    cost: '800 pts',
    description:
      'Espada más oscura que la noche que cambia al estilo de su portador. Cuando hay un enemigo de la luz cerca, brilla con una intensidad morada. Aumenta el daño un 40 % y hace el doble de daño a los enemigos de la luz.',
    stats: ['Daño 180', '+40 % de daño', 'Doble daño contra enemigos de la luz'],
    upgrade: 'No se puede mejorar',
  },
  {
    id: 'armadura-caos',
    name: 'Armadura del caos',
    cost: '800 pts',
    description:
      'Armadura oscura con pinchos, líneas de tono morado y un rostro de dragón esculpido en el pecho. Potencia un 30 % el daño de los compañeros oscuros y da probabilidad de asustar cada vez que ataca.',
    stats: ['Defensa 50', '+30 % de daño a compañeros oscuros', 'Probabilidad de asustar al atacar'],
  },
];

export const SPECIAL_ITEM_NOTES: NoteItem[] = [
  {
    kind: 'clarify',
    text: 'Los precios figuran en «pts». El original no aclara si se pagan con puntos de armonía o de caos, ni si ambas sendas comparten moneda. Tampoco detalla el coste de mejorar los medallones.',
  },
  {
    kind: 'clarify',
    text: 'En la armadura del caos, el original no indica si se puede mejorar ni concreta cómo se aplica el 30 % a los compañeros oscuros.',
  },
];

/* ── Monstruos ──────────────────────────────────────────────────────────── */

export interface MonsterScaleRow {
  category: string;
  hp: string;
  damage: string;
  cap: string;
}

export const MONSTER_SCALING: MonsterScaleRow[] = [
  { category: 'Comunes', hp: '5 %', damage: '5 %', cap: '—' },
  { category: 'Raros', hp: '6,5 %', damage: '6 %', cap: '—' },
  { category: 'Épicos', hp: '8,5 %', damage: '7 %', cap: '10 500 de vida' },
  { category: 'Alphas', hp: '9,3 %', damage: '7,5 %', cap: '—' },
];

export const MONSTER_SCALING_NOTES: NoteItem[] = [
  {
    kind: 'team',
    text: 'Cada nivel de la criatura multiplica su vida y su daño según estos porcentajes. El equipo confirmó que los épicos tienen un tope de 10 500 de vida.',
  },
  {
    kind: 'clarify',
    text: 'El original no incluye a los legendarios en esta tabla ni indica el valor base sobre el que se aplican los porcentajes.',
  },
];

export const MONSTER_MONEY: PriceRow[] = [
  { label: 'Común', value: '50–100 oro' },
  { label: 'Raro', value: '100–150 oro' },
  { label: 'Épico', value: '350–400 oro' },
  { label: 'Alpha', value: '500–600 oro' },
];

export const MONSTER_MONEY_NOTE =
  'El original no incluye a los legendarios en esta lista. Las cifras están tal como aparecen en el mensaje de Gabo.';

export const CLASS_LEVEL_SUMMARY =
  'El nivel de clase llega hasta 5. Cada nivel desbloquea una habilidad, así que la clase tiene 5 habilidades en total. Se empieza con 100 de experiencia y se sube 50 de experiencia por nivel.';

export const CLASS_LEVEL_ROWS: PriceRow[] = [
  { label: 'Comunes', value: '10–20 de XP' },
  { label: 'Raros', value: '15–25 de XP' },
  { label: 'Épicos', value: '30–40 de XP' },
  { label: 'Alphas', value: '60–70 de XP' },
  { label: 'Legendarios', value: '100–200 de XP' },
];

export const CLASS_LEVEL_NOTES: NoteItem[] = [
  {
    kind: 'team',
    text: 'La experiencia de clase se llena con la XP que sueltan los monstruos. El personaje tiene además su propia barra de experiencia de nivel, separada de la barra de clase.',
  },
  {
    kind: 'clarify',
    text: 'El texto original dice que se empieza con 100 de experiencia y que se sube 50 por nivel, pero no concreta si los requisitos son 100, 150, 200, 250 y 300 o si los 100 iniciales son experiencia acumulada. Pendiente de confirmar con el cuaderno.',
  },
  {
    kind: 'info',
    text: 'El bloque de «Nivel de clase» aparece dos veces en los mensajes del equipo; aquí se muestra una sola vez.',
  },
];

/* ── Ideas ──────────────────────────────────────────────────────────────── */

export type IdeaStatus = 'idea' | 'hecho';

export interface IdeaEntry {
  number: number;
  title: string;
  detail?: string;
  status: IdeaStatus;
}

export const GAME_IDEAS: IdeaEntry[] = [
  { number: 1, title: 'Transformaciones de clases', status: 'idea' },
  {
    number: 2,
    title: 'Misiones de reyes',
    detail: 'Comercio, batalla y oleada, además de la estabilidad de los pueblos.',
    status: 'idea',
  },
  { number: 3, title: 'Alquimia', status: 'idea' },
  {
    number: 4,
    title: 'Puntos de armonía y caos',
    detail: 'Objetos canjeables y su utilidad.',
    status: 'idea',
  },
  { number: 5, title: 'Batalla de barcos', status: 'idea' },
  { number: 6, title: 'Misiones de jugadores antiguos y sus aliados', status: 'idea' },
  { number: 7, title: 'Transporte con barco', status: 'idea' },
  { number: 8, title: 'Cambio de tiempo', status: 'idea' },
  { number: 9, title: 'Cambio de clase a hombre lobo', status: 'idea' },
  { number: 10, title: 'Debilidades de cada clase', status: 'hecho' },
  { number: 11, title: 'Utilidad de las armas base', status: 'idea' },
  {
    number: 12,
    title: 'Islas flotantes',
    detail: 'Nuevas mazmorras con minimapas y jugabilidad estilo Mario Party.',
    status: 'idea',
  },
  { number: 13, title: 'Catástrofes en los mapas', status: 'idea' },
  { number: 14, title: 'Rango de clases', status: 'idea' },
  { number: 15, title: 'Efectos de armas', status: 'idea' },
];

export interface SuddenIdea {
  title: string;
  text: string;
}

export const SUDDEN_IDEAS: SuddenIdea[] = [
  {
    title: 'Escudos',
    text: 'Los escudos tienen la habilidad única de poder proteger a aliados.',
  },
  {
    title: 'Daño base',
    text: 'Subir el daño base si el juego sigue resultando lento.',
  },
  {
    title: 'Maná',
    text: 'El maná se recarga un 50 % cada dos turnos.',
  },
];

export interface MusicCue {
  className: string;
  song: string;
  artist?: string;
  text: string;
}

export const CLASS_MUSIC: MusicCue[] = [
  {
    className: 'Clase Ángel',
    song: 'Freedom',
    text: 'Suena durante la pelea para conseguir la clase Ángel.',
  },
  {
    className: 'Clase Demonio',
    song: 'God Hates Us',
    text: 'Suena durante la pelea para conseguir la clase Demonio.',
  },
  {
    className: 'Clase Vampiro',
    song: 'Welcome to the Family',
    artist: 'Avenged Sevenfold',
    text: 'La misión final se divide en dos partes. En la primera, el jugador se enfrenta al jefe final con poco poder. En la segunda, el jugador ya es vampiro y debe enfrentarse al jefe final con todo su poder; ahí suena esta canción.',
  },
];

export const IDEA_NOTES: NoteItem[] = [
  {
    kind: 'info',
    text: '«Debilidades de cada clase» es la única entrada marcada como «Hecho» en el texto original del equipo. El resto son ideas sin implementar.',
  },
  {
    kind: 'info',
    text: 'El bloque de «Nivel de clase» aparece repetido en los mensajes del equipo; se documenta una sola vez en la página Monstruos.',
  },
];

/* ── Por aclarar ────────────────────────────────────────────────────────── */

export interface PendingItem {
  id: string;
  title: string;
  /** Lo que el texto ya dice o ya quedó aclarado. */
  context: string;
  /** Preguntas concretas para el equipo. */
  questions: string[];
  /** Página donde vive el dato relacionado. */
  source: PageId;
}

export interface PendingGroup {
  area: string;
  intro: string;
  items: PendingItem[];
}

export const PENDING_GROUPS: PendingGroup[] = [
  {
    area: 'Reglas',
    intro: 'Reglas vigentes y el cambio de «Cárcel de los magos».',
    items: [
      {
        id: 'regla-defender-empujar',
        title: 'Alcance de «No se puede defender y empujar»',
        context: 'La regla 1 se conserva tal cual: «No se puede defender y empujar».',
        questions: [
          '¿Se refiere a que no se pueden usar defensa y empuje en la misma acción o en el mismo turno, o a que un personaje no puede combinar ambas cosas en general?',
          '¿Afecta solo a acciones básicas o también a habilidades que defienden y empujan a la vez?',
        ],
        source: 'reglas',
      },
      {
        id: 'carcel-magos-valores',
        title: 'Efecto y valores de «Cárcel de los magos»',
        context:
          'Ya está aclarado que puedes lanzarla al enemigo durante tu turno o usarla como contraataque cuando el enemigo te ataca, siempre que esté en rango. El texto no describe qué le hace la cárcel al objetivo.',
        questions: [
          '¿Qué efecto exacto tiene la cárcel sobre el enemigo: inmovilizar, impedir acciones, hacer daño u otro?',
          '¿Cuánto dura, qué rango tiene, cuánto daña y cuántos turnos de cooldown tiene?',
          'Si se usa como contraataque, ¿se aplica igualmente su cooldown y afecta al turno siguiente?',
        ],
        source: 'reglas',
      },
    ],
  },
  {
    area: 'Comercio y reino',
    intro: 'Tramos de pérdida, servicios, reino y mejora del vendedor.',
    items: [
      {
        id: 'muerte-tramos',
        title: 'Tramos de la pérdida de oro al morir',
        context:
          'La pérdida al morir sigue la tabla por nivel: 1–10: 20 %, 10–20: 25 %, 20–30: 30 %, 30–40: 40 %, 40–50: 50 %. Esta tabla sustituye al 25 % fijo del manuscrito.',
        questions: [
          '¿A qué tramo pertenecen exactamente los niveles 10, 20, 30 y 40, que aparecen en dos tramos? Por ejemplo, ¿el nivel 10 pierde 20 % o 25 %?',
          '¿Qué porcentaje se pierde por encima del nivel 50?',
          '¿La pérdida se calcula sobre todo el oro que lleva el personaje en ese momento?',
        ],
        source: 'comercio',
      },
      {
        id: 'servicios-contexto',
        title: 'Condiciones de taberna, carroza, contratar, soborno e impuestos',
        context:
          'La lista de servicios y costes es: Taberna 300–600 oro; Carroza 300 oro por pueblo; Contratar 2 000–4 000 oro; Soborno 15 000–20 000 oro; Impuestos 3 000–10 000 oro.',
        questions: [
          '¿La taberna cobra por noche, por turno o por un servicio concreto?',
          '¿Qué incluye «Contratar» (mercenarios, NPC, criaturas) y durante cuánto tiempo?',
          '¿Qué se consigue con el soborno y en qué situaciones se puede usar?',
          '¿Los impuestos son por turno, por parcela o al entrar en una zona? ¿Quién los cobra y con qué frecuencia?',
        ],
        source: 'comercio',
      },
      {
        id: 'reino-acceso',
        title: 'Reino: cómo se obtiene y alcance del 20 %',
        context:
          'El Reino no es una parcela: se refiere a ser rey de un reino, y solo se puede ser rey de un reino al mismo tiempo. Como rey se obtienen 50 000 oro por cada turno de juego y un 20 % de cada venta realizada en las tiendas.',
        questions: [
          '¿Cómo se llega a ser rey de un reino: conquista, misión, herencia u otro sistema?',
          '¿El 20 % de las ventas es de todas las tiendas del reino o solo de las tiendas que posee el rey?',
          '¿El título de rey se puede perder? Si se pierde, ¿qué pasa con las propiedades y los ingresos?',
        ],
        source: 'comercio',
      },
      {
        id: 'vendedor-robo',
        title: 'Probabilidad de robo y mejora del vendedor',
        context:
          'Cada tienda produce 3 000 oro por turno y permite mejorar al vendedor hasta nivel 4 por 10 000, 20 000, 30 000 y 40 000 oro. El original solo dice que la mejora reduce la probabilidad de robo y que, a nivel 4, el vendedor puede derrotar a jugadores de nivel 50.',
        questions: [
          '¿Cuál es la probabilidad de robo con el vendedor en cada nivel (sin mejorar y del 1 al 4)?',
          '¿Quién puede intentar robar una tienda y cómo se resuelve el intento?',
          '¿La mejora se paga por tienda o una sola vez para todas las tiendas del jugador?',
        ],
        source: 'comercio',
      },
    ],
  },
  {
    area: 'Equipamiento',
    intro: 'La propuesta de armaduras con reducción porcentual.',
    items: [
      {
        id: 'armaduras-legendarias',
        title: 'Armaduras legendarias y acumulación de porcentajes',
        context:
          'La tabla de reducción de daño cubre casco, pechera, chalecos, pantalones, botas de armadura, botas de cuero y brazaletes en calidades común, rara y épica. No hay fila de legendario. El equipo ya avisó de que los números pueden cambiar tras probarlos.',
        questions: [
          '¿Qué porcentajes de reducción tendrán las armaduras legendarias?',
          '¿Cómo se combinan las reducciones de varias piezas: se suman, se multiplican o tienen un tope máximo?',
          '¿Los porcentajes actuales son definitivos o se ajustarán después de las pruebas?',
        ],
        source: 'equipamiento',
      },
    ],
  },
  {
    area: 'Armonía y caos',
    intro: 'Moneda, mejoras, efectos y diferencia entre monturas.',
    items: [
      {
        id: 'armonia-moneda',
        title: 'Moneda de los «pts», mejoras y efectos',
        context:
          'Los objetos cuestan 50, 300 u 800 pts. Los medallones aumentan 5 puntos y se pueden mejorar; las espadas celestial y del caos no se pueden mejorar; la armadura celestial tampoco; de la armadura del caos no se dice. La armadura del caos potencia un 30 % el daño de los compañeros oscuros y da probabilidad de asustar al atacar.',
        questions: [
          '¿Los «pts» se pagan con puntos de armonía o de caos, o con otra moneda? ¿Son la misma moneda para ambas sendas?',
          '¿Cuánto cuesta mejorar cada medallón y cuánto aumenta por nivel?',
          '¿Cómo se consiguen puntos de armonía o de caos además del medallón?',
          '¿La armadura del caos se puede mejorar? ¿El 30 % se aplica a todos los compañeros oscuros y cómo funciona «asustar» (duración y probabilidad)?',
        ],
        source: 'armonia-caos',
      },
      {
        id: 'monturas',
        title: 'Diferencia entre las dos monturas',
        context:
          'La montura de halcón celestial permite cambiar de zona con rapidez; la de cuervo espectral permite cambiar de zona cuando quieras. Ambas cuestan 300 pts.',
        questions: [
          '¿Qué diferencia mecánica hay entre «cambiar de zona con rapidez» y «cambiar de zona cuando quieras»: tiempo de viaje, coste, límite de usos o requisitos?',
          '¿Se pueden usar en combate o solo fuera de él?',
        ],
        source: 'armonia-caos',
      },
    ],
  },
  {
    area: 'Monstruos',
    intro: 'Nivel de clase y escalado por nivel.',
    items: [
      {
        id: 'clase-requisitos',
        title: 'Requisitos exactos y habilidades del nivel de clase',
        context:
          'El nivel de clase llega a 5. Cada nivel desbloquea una habilidad (5 en total). Se empieza con 100 de experiencia y se sube 50 de experiencia por nivel. La XP de clase se llena con la que sueltan los monstruos y es una barra separada de la experiencia del personaje.',
        questions: [
          '¿Los requisitos son 100, 150, 200, 250 y 300 de experiencia, o los 100 iniciales son experiencia ya acumulada?',
          '¿Qué habilidad desbloquea cada nivel de clase y cómo se elige o se aprende?',
          'Al llegar a nivel 5, ¿se sigue acumulando experiencia de clase para otra cosa?',
        ],
        source: 'monstruos',
      },
      {
        id: 'escalado-base',
        title: 'Valores base del escalado y legendarios',
        context:
          'Cada nivel de la criatura multiplica vida y daño: Comunes 5 % / 5 %, Raros 6,5 % / 6 %, Épicos 8,5 % / 7 % con tope de 10 500 de vida y Alphas 9,3 % / 7,5 %. Los legendarios no aparecen ni en el escalado ni en el dinero por categoría.',
        questions: [
          '¿Sobre qué valores base de vida y daño se aplican esos porcentajes por nivel?',
          '¿Qué porcentajes de vida y daño usan los legendarios?',
          '¿Cuánto oro suelta un legendario, que tampoco aparece en la tabla de dinero por categoría?',
        ],
        source: 'monstruos',
      },
    ],
  },
  {
    area: 'Bestiario ártico',
    intro: 'Afinidades, habilidades sin cifra y lagunas del nuevo bestiario.',
    items: [
      {
        id: 'artico-afinidades',
        title: 'Afinidades del bestiario ártico',
        context:
          'El texto de Danilo sobre la zona ártica no asigna afinidades a las criaturas. La wiki añadió Hielo como séptima afinidad y repartió las demás según el tema de cada criatura: Hielo, Tierra, Veneno, Maldición y Viento.',
        questions: [
          '¿Hielo debe ser una afinidad oficial del juego, o las criaturas árticas solo usan las afinidades que ya existían?',
          '¿Qué afinidades corresponden exactamente a cada una de las 40 criaturas árticas?',
          '¿Las afinidades son elementos de combate, temas de diseño o ambos?',
        ],
        source: 'criaturas',
      },
      {
        id: 'artico-habilidades-sin-ef',
        title: 'Habilidades sin «Ef», pasivas y términos del bestiario ártico',
        context:
          'En el bestiario ártico, 14 habilidades activas no indican «Ef» y 3 aparecen marcadas como «(pasiva)» (Instinto arácnido de Scarlet Prince y Scarlet Queen, y Ultra precisión de Cataleia). La wiki registra «Ef: N» como cooldown y muestra las pasivas como «Pasiva». El texto también usa «smash», «Pierce», «grado 2», «+2 a los enemigos», «dado de impacto a distancia» y porcentajes marcados como «editable».',
        questions: [
          '¿«Ef: N» es el cooldown de la habilidad, igual que en el manuscrito anterior?',
          'En las 14 habilidades sin «Ef», ¿falta el dato de cooldown o son habilidades pasivas o de otro tipo?',
          '¿Qué significan exactamente «smash», «Pierce» y «clase de grado 2», y qué efectos tienen «+2» de veneno y «+1» al dado de impacto a distancia?',
          '¿Los porcentajes marcados como «editable» (20 % de vida de los esbirros, 5 % del rugido) son valores por defecto que el equipo ajustará más adelante?',
        ],
        source: 'criaturas',
      },
      {
        id: 'artico-botin',
        title: 'Botín de Rey draug y rareza de Saliva escarchada',
        context:
          'El texto de Rey draug no incluye lista de botín, así que su artículo queda sin botín. Bestia invernal deja «Saliva escarchada» sin nivel de rareza, por lo que se muestra como «Drop». El resto de criaturas árticas repiten «c.d.o» o «cdo» (cantidad de oro), que no se cuenta como botín de objeto.',
        questions: [
          '¿Rey draug tiene botín y, si lo tiene, cuál es y de qué rareza?',
          '¿Qué rareza tiene «Saliva escarchada» de Bestia invernal?',
          '¿«c.d.o» significa siempre «cantidad de oro» y debe mostrarse aparte del botín de objeto?',
        ],
        source: 'criaturas',
      },
    ],
  },
  {
    area: 'Gremios',
    intro: 'Lista abierta en el texto original.',
    items: [
      {
        id: 'gremios-lista',
        title: 'Lista completa de gremios y clases asociadas',
        context:
          'Los gremios se crean para generar aliados. Para crearlos hay que derrotar y conquistar a sus líderes; el original nombra ladrones, asesinos, cazadores, berserkers, paladines y samuráis, y deja la lista abierta con «etc.». Cada gremio permite conseguir las clases de su tipo.',
        questions: [
          '¿Cuál es la lista completa de tipos de gremio y de sus líderes?',
          '¿Qué clase concreta se obtiene con cada gremio y qué hay que hacer para desbloquearla?',
          '¿Cuántos gremios puede tener un jugador o un reino al mismo tiempo?',
        ],
        source: 'comercio',
      },
    ],
  },
  {
    area: 'Ideas',
    intro: 'Dos ideas con redacción ambigua y el alcance de «Hecho».',
    items: [
      {
        id: 'hecho-significado',
        title: 'Significado de «Hecho» en «Debilidades de cada clase»',
        context:
          'Es la única idea marcada como «Hecho» en el mensaje original; las otras 14 están como «Idea». El juego todavía no ha empezado a desarrollarse.',
        questions: [
          '¿«Hecho» significa que ya está diseñada, que está aprobada o que ya está implementada en el proyecto?',
          'Si ya está implementada, ¿dónde se puede consultar?',
        ],
        source: 'ideas',
      },
      {
        id: 'islas-flotantes',
        title: '«Islas flotantes»: mini mapas y jugabilidad',
        context:
          'El original dice: «Islas flotantes (nuevas dungeos) Mini mapas, jugabilidad estilo Mario party».',
        questions: [
          '¿«Mini mapas» se refiere a minimapas, a minijuegos o a ambos?',
          '¿Qué tipo de jugabilidad estilo Mario Party se busca: tablero con dados, minijuegos, competición entre jugadores u otra?',
          '¿Cuántas islas habrá y serán mazmorras independientes o parte de una misma zona?',
        ],
        source: 'ideas',
      },
      {
        id: 'rango-clases',
        title: 'Qué es «Rango de clases»',
        context: 'La idea 14 de la lista del equipo dice solo «Rango de clases».',
        questions: [
          '¿Es un nivel de maestría dentro de cada clase, una categoría global parecida a los rangos Común–Legendario o un sistema de prestigio entre jugadores?',
          '¿Cómo se sube y qué desbloquea?',
        ],
        source: 'ideas',
      },
    ],
  },
];

export const PENDING_COUNT = PENDING_GROUPS.reduce(
  (total, group) => total + group.items.length,
  0,
);
