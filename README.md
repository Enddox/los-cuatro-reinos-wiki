# Wiki de desarrollo · Los Cuatro Reinos

Wiki interna para el equipo de **Los Cuatro Reinos**, un videojuego que todavía no ha empezado a desarrollarse. Reúne lo que el grupo de desarrollo ha pensado hasta ahora —criaturas, reglas, comercio, equipamiento, objetos especiales, monstruos e ideas— para consultarlo, discutirlo y decidir qué implementar. Las dudas que siguen abiertas están centralizadas en la página **Por aclarar**.

Es una wiki de **solo texto** con **tema oscuro de bajo brillo**: no hay fotos, dibujos ni ilustraciones, y el fondo es de carbón cálido con texto marfil suave y acentos terracota, sin degradados luminosos. Cada sección tiene su propia página y las criaturas tienen además su artículo completo, con su estado de desarrollo visible.

El proyecto vive en `D:\Godot\Bestiario`; la carpeta conserva el nombre anterior.

## Página publicada

- **URL pública:** https://enddox.github.io/los-cuatro-reinos-wiki/
- **Repositorio:** https://github.com/Enddox/los-cuatro-reinos-wiki
- La rama `main` contiene el código fuente. La rama `gh-pages` contiene el sitio compilado (`dist/`) que sirve GitHub Pages.
- Para actualizar la web: `npm run build` y subir el contenido de `dist/` (con `.nojekyll`) a la rama `gh-pages`.

## Cómo ejecutarla

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:5181
npm run verify     # typecheck + Vitest + Playwright + build
```

## Páginas de la wiki

| Página | Dirección | Contenido |
|---|---|---|
| Inicio | `/` | Portada, aviso de preproducción e índice de secciones. |
| Criaturas | `?pagina=criaturas` | Categorías, guía de lectura, buscador, filtros por rango, afinidad y zona, y las 80 criaturas de las zonas volcánica-desértica y ártica. |
| Reglas | `?pagina=reglas` | Reglas vigentes, cambio de «Cárcel de los magos» y decisiones descartadas. |
| Comercio | `?pagina=comercio` | Compra, venta, servicios, parcelas, casas, reino y pérdida de oro al morir. |
| Equipamiento | `?pagina=equipamiento` | Precios de compra y tabla de reducción de daño de armaduras. |
| Armonía y caos | `?pagina=armonia-caos` | Ocho objetos especiales: medallones, monturas, espadas y armaduras. |
| Monstruos | `?pagina=monstruos` | Escalado por nivel, dinero por categoría y nivel de clase con su XP. |
| Ideas | `?pagina=ideas` | Backlog de 15 ideas, ideas repentinas y música para las clases. |
| Por aclarar | `?pagina=por-aclarar` | Las 18 preguntas abiertas, con contexto y preguntas concretas para el equipo. |

Los enlaces antiguos sin `pagina` que traen filtros o una criatura (`?rango=raro`, `?zona=artica`, `?criatura=...`) se resuelven como la página de Criaturas. Un artículo abierto desde la portada conserva `pagina=inicio` para que al cerrarlo se vuelva a la portada.

## Qué incluye

- Navegación de páginas en una segunda fila de cabecera, con pestaña activa (`aria-current="page"`) y desplazamiento horizontal en móvil.
- **Inicio**: propósito de la wiki, aviso «Preproducción · desarrollo no iniciado», artículo destacado (Dragón anciano) e índice de las ocho secciones.
- **Criaturas**: portal de categorías por rango, afinidad y zona, guía de lectura, buscador, filtros con contadores contextuales, estado vacío y 80 artículos (40 volcánicos y 40 árticos).
- **Artículo de criatura** en un `<dialog>` nativo: relato, habilidades numeradas con su cooldown, efectos y marca «Pasiva», botín, artículos relacionados, estado de desarrollo, datos de campo (zona, tamaño, hábitat), debilidades, defensa inicial cuando el manuscrito la trae y rasgos.
- **Páginas de documentación** con tablas semánticas, notas editoriales de tres tipos («Nota de edición», «Aclaración del equipo» y «Por aclarar») y enlaces internos.
- **Por aclarar**: página dedicada con cada duda pendiente, lo que ya está decidido, las preguntas concretas y un enlace a la sección donde vive el dato.
- Filtros, búsqueda y artículo abierto guardados en la URL. Cambiar de página usa `pushState`; Atrás y Adelante funcionan.
- Diseño oscuro y adaptable a móvil, tableta y escritorio; movimiento reducido respetado.
- Sin imágenes en el contenido: los únicos SVG son iconos funcionales de interfaz (buscar, cerrar, flechas, botón aleatorio).

## Tema oscuro

Toda la wiki usa una paleta oscura pensada para no cansar la vista:

- Fondo `#1c1b19` y superficies `#252320` / `#2c2925`; nada de blanco puro ni papel brillante.
- Texto principal `#ddd7cb`, secundario `#c4bcae` y atenuado `#a39b8d`.
- Acento terracota `#d3917d` y oro apagado `#c6a978`; los colores de rango, afinidad y estado se aclararon para leerse sobre fondo oscuro.
- Sin degradados radiales ni halos cálidos; sombras negras y filetes tenues.
- `color-scheme: dark` y `theme-color: #1c1b19`.

## Cooldown

Cada habilidad indica su **cooldown**: los turnos que tarda en volver a estar disponible después de usarla. Los artículos muestran `Cooldown: 2 turnos`, `Cooldown: 3 turnos`, etc., y `Cooldown: sin dato` cuando el manuscrito no indica la cifra. En los datos, el campo `cooldown` de `Ability` guarda esos turnos (`null` si faltan) y `passive` marca las habilidades pasivas, que se muestran como «Pasiva» en lugar de un cooldown.

En el bestiario ártico, el valor «Ef: N» se registra como cooldown y las duraciones («Dura N turnos») se conservan en la descripción de la habilidad.

## Estado de desarrollo

Cada criatura tiene un campo `status` en `src/data/monsters.ts`. Los estados disponibles están en `src/data/meta.ts`:

| Valor | Etiqueta | Significado |
|---|---|---|
| `idea` | Idea sin implementar | Anotada como idea; el desarrollo no ha comenzado y no se ha decidido si se implementará. |
| `pendiente` | Pendiente de implementar | Aprobada para implementar; aún sin código ni datos cerrados. |
| `en-desarrollo` | En desarrollo | En implementación; puede cambiar mientras se programa. |
| `implementado` | Implementado | Ya existe en el juego. |

Ahora mismo las 80 criaturas tienen `status: 'idea'`. Al cambiar el estado de una criatura, la tarjeta, el artículo y el buscador lo reflejan; si el equipo empieza a implementar, hay que ajustar también la prueba unitaria que exige que las 80 sigan como `idea`.

Cada criatura pertenece a una `region` (`volcanica-desertica` o `artica`) y tiene una o varias afinidades (`elements`): Tierra, Fuego, Veneno, Maldición, Viento, Humo e Hielo. Las 40 criaturas árticas están en `src/data/arcticMonsters.ts`; las 40 volcánicas permanecen en `src/data/monsters.ts` y el catálogo las une en `MONSTERS`.

La página **Ideas** usa su propio estado, tal como aparece en el texto original del equipo: 14 entradas son «Idea» y una, «Debilidades de cada clase», está marcada como «Hecho».

## Aclaraciones aplicadas

- **Cooldown:** son los turnos que tarda una habilidad en volver a estar disponible después de usarla.
- **Reglas descartadas:** «revisar una cosa dos veces» y «usar el Abismo una vez cada 10 niveles». El Abismo se retira del juego por ahora. De la regla de pociones se descartó el modificador de Intimidación y Carisma; se mantiene solo la parte clara: pedir pociones a aventureros y vendedores una vez por jugada. Las reglas vigentes son 3.
- **Cárcel de los magos:** antes se lanzaba; ahora puedes lanzarla al enemigo durante tu turno o usarla como contraataque cuando el enemigo te ataca, siempre que esté dentro del rango de la habilidad.
- **Precios sin «al vender»:** son precios de compra. Los marcados «al vender» son de venta.
- **Pérdida de oro al morir:** sigue la tabla por nivel (20 %, 25 %, 30 %, 40 % y 50 %). Sustituye al 25 % fijo del manuscrito.
- **Escalado de monstruos:** los porcentajes de vida y daño son por cada nivel de la criatura. Los épicos tienen un tope de 10 500 de vida.
- **Nivel de clase:** máximo 5; cada nivel desbloquea una habilidad (5 habilidades en total). Se empieza con 100 de experiencia y se sube 50 por nivel. La experiencia de clase se llena con la XP que sueltan los monstruos (Comunes 10–20 … Legendarios 100–200). El personaje tiene además su propia barra de experiencia de nivel.
- **Reino:** no es una parcela. Es cuando el personaje llega a ser rey de un reino, y solo se puede ser rey de un reino al mismo tiempo. Las ganancias «por cada turno de juego» son de cosas que ya son tuyas y producen oro en cada turno. Como rey se obtienen 50 000 oro por turno y un 20 % de cada venta en las tiendas.
- **Casas:** sirven para reclutar NPC del mundo y alojarlos como reserva, para cuando no quieras tenerlos en tu party. El texto no les asigna ingresos por turno.

## Dudas abiertas

La página **Por aclarar** (`?pagina=por-aclarar`) reúne las 18 preguntas que siguen pendientes, agrupadas por área y con su contexto. En resumen:

- Reglas: alcance de «No se puede defender y empujar»; efecto, duración, rango, daño y cooldown de «Cárcel de los magos».
- Comercio y reino: a qué tramo pertenecen los niveles 10, 20, 30 y 40 (y qué pasa por encima de 50); condiciones de taberna, carroza, contratar, soborno e impuestos; cómo se obtiene el Reino y alcance del 20 %; probabilidades de robo y mejora del vendedor.
- Equipamiento: porcentajes de armaduras legendarias y cómo se acumulan las reducciones.
- Armonía y caos: moneda de los «pts», coste de mejorar medallones, cómo se ganan puntos, mejoras y efecto de la armadura del caos y diferencia entre las dos monturas.
- Monstruos: requisitos exactos de nivel de clase (100, 150, 200, 250 y 300, o 100 acumulados), habilidad de cada nivel, valores base del escalado y datos de los legendarios.
- Bestiario ártico: afinidades asignadas a las criaturas árticas y si Hielo es oficial; significado de «Ef», de las 14 habilidades activas sin cifra, de las 3 pasivas y de términos como «smash», «Pierce» o «editable»; botín ausente de Rey draug y rareza de Saliva escarchada.
- Gremios: lista completa de tipos de gremio, líderes y clases asociadas.
- Ideas: qué significa «Hecho» en «Debilidades de cada clase»; si «Islas flotantes» habla de minimapas o minijuegos; qué es «Rango de clases».

## Datos y edición de textos

Los textos de `src/data/monsters.ts`, `src/data/arcticMonsters.ts`, `src/data/wiki.ts` y `src/data/meta.ts` se corrigieron con la skill global `humanizer`: ortografía, tildes, puntuación, nombres y redacción. No se cambiaron cifras, mecánicas, botines ni hechos de los mensajes originales de Danilo y Gabo.

Cuando el manuscrito de criaturas no indica un dato, la interfaz lo marca en lugar de inventarlo:

- **Volcánicas sin cooldown indicado (11 habilidades):** Familiar de arena (Caimán de arena), Explosión en llamas (Espectro de fuego), Charco de magma (Slime de magma; el original no indica la cifra), Llamado de dragón (Dragón joven), Levantamiento de muertos (Faraón maldito), Endurecimiento (Gárgola), Llamado (Dragón adulto), Llamado de escorpión (Gran escorpión), Escamas de piedra (Dragón rocoso), Llamado de la reina (Reina hormiga) y ¡Devoradores! (Deidad de la arena).
- **Árticas sin cooldown indicado (14 habilidades activas):** Recuerdos olvidados (Draug), Auto reconstrucción (Autómata), Modo vuelo (Escarabajo de cristal), Engullir y Engendrar (Cave stalker), Separación espectral (Cristalys), Olfato de cazador (Bestia invernal), Llamado salvaje y Bestia interna (Cataleia), Súper cañón repulsor y Tecno dragones (Dragón autómata), Gran piedra (Imperial de hielo) y Espíritu de batalla y Súper desarrollo (Rey draug).
- **Habilidades pasivas (3):** Instinto arácnido (Scarlet Prince y Scarlet Queen) y Ultra precisión (Cataleia). Se muestran como «Pasiva», no como cooldown faltante.
- **Sin botín registrado (2):** Gran wyvern y Rey draug.
- **Botín sin nivel de rareza (4):** Trozo (Rocoso de humo), Cabeza (Dragón rocoso), Corona del señor del volcán (Señor del volcán) y Saliva escarchada (Bestia invernal). Se muestran como «Drop».
- **«c.d.o» / «cantidad de oro»:** no se cuenta como botín de objeto, igual que en el manuscrito volcánico; el artículo solo lista los objetos.
- **Defensa inicial:** solo el Mamut invernal trae tabla de defensa por niveles (5, 15, 25, 35 y 50); se muestra en su artículo.
- **Debilidades:** solo se muestran las que aparecen en el manuscrito (por ejemplo, fuego, magia de luz o sol); las criaturas que no las traen no tienen ese bloque.
- **Afinidades árticas:** el manuscrito ártico no las asigna. La wiki añadió Hielo como séptima afinidad y clasificó las criaturas por tema (Hielo, Tierra, Veneno, Maldición o Viento); queda anotado en «Por aclarar» para que el equipo lo confirme.

## Estructura

| Ruta | Contenido |
|---|---|
| `src/data/types.ts` | Tipos de criaturas, habilidades, botín, efectos, afinidades, zonas y estados. |
| `src/data/meta.ts` | Rangos, zonas (volcánica-desértica y ártica), afinidades (incluida Hielo), efectos (incluidos congelación, sueño, invisibilidad, robo e hipnosis), niveles de botín y estados de desarrollo. |
| `src/data/arcticMonsters.ts` | Las 40 criaturas de la zona ártica con sus textos corregidos, debilidades, pasivas y defensa inicial. |
| `src/data/monsters.ts` | Las 40 criaturas volcánicas y el catálogo `MONSTERS` que une ambas zonas (80). |
| `src/data/wiki.ts` | Páginas y contenido de reglas, comercio, equipamiento, armonía y caos, monstruos, ideas y preguntas abiertas. |
| `src/lib/catalog.ts` | Búsqueda, filtros, agrupación, contadores y vínculos. |
| `src/lib/urlState.ts` | Página, filtros y artículo abierto en la URL; `pageHref()` y `navigatePage()`. |
| `src/pages/` | Componentes de las siete páginas de documentación (incluida Por aclarar). |
| `src/components/WikiLink.tsx` | Enlace interno con URL real y navegación sin recarga. |
| `src/components/WikiUI.tsx` | Cabecera de página y notas editoriales. |
| `src/components/WikiHome.tsx` | Índice de secciones de la portada. |
| `src/components/WikiCategories.tsx` | Portal de categorías por rango, afinidad y zona. |
| `src/components/` | Cabecera, portada, guía, filtros, rejilla, artículo, pie e iconos. |
| `src/styles/` | Tokens, base, layout, artículo y páginas de wiki. |
| `src/**/*.test.ts` | Pruebas unitarias de datos, contenido de la wiki y URL. |
| `e2e/wiki.spec.ts` | Pruebas de navegador con Playwright y Axe. |
| `scripts/` | Utilidades de revisión visual con capturas. |
| `docs/design-notes.md` | Decisiones de diseño, accesibilidad y auditoría de datos. |

## Pruebas y verificación

```bash
npm run typecheck   # TypeScript en modo estricto
npm test            # 30 pruebas unitarias: datos, catálogo, preguntas abiertas, filtros y URL
npm run test:e2e    # 11 pruebas Playwright: navegación, filtros, artículo, páginas, bestiario ártico, Por aclarar, responsive y Axe
npm run build       # comprobación de tipos y build de producción
npm run verify      # ejecuta todo lo anterior en orden
```

Las pruebas E2E recorren las nueve páginas, comprueban la navegación y el historial, que no haya imágenes, que las categorías apliquen filtros de rango, afinidad y zona, el estado de idea, los datos clave de cada sección, las reglas descartadas, el Reino y las casas, el bestiario ártico (pasivas, debilidades, defensa inicial, botín sin rareza), las 18 preguntas abiertas, la ausencia de desbordamiento horizontal a 375, 768, 1024 y 1440 px y Axe con WCAG 2.0/2.1 A y AA en todas las páginas y en dos artículos abiertos.

Para regenerar las capturas de `screenshots/` con el servidor de desarrollo en marcha (`npm run dev`):

```bash
node scripts/screenshots.mjs
node scripts/responsive-review.mjs
```

## Skills aplicadas

- **`humanizer` (global):** corrección de los textos de criaturas, reglas, precios, objetos, ideas, preguntas abiertas y notas de la interfaz.
- **Skills de `C:\Users\Aleja\Documents\Diamond_Scorer\.agents\skills`:**
  - `ui-ux-pro-max`: guías de UX para filtros, chips, modales, tablas y estados vacíos.
  - `vercel-react-best-practices` y `vercel-composition-patterns`: estado derivado sin efectos, `useDeferredValue`, estado en la URL, componentes separados y ausencia de `forwardRef`.
  - `web-design-guidelines`: foco visible, etiquetas, `aria-pressed`, `aria-current`, `aria-live`, movimiento reducido, enlaces reales y evitación de `transition: all`.
  - `planning-and-task-breakdown`: plan y lista de tareas en `tasks/`.
  - `verification-before-completion`: typecheck, pruebas, E2E y build ejecutados antes de cerrar.
- La consulta de estilo de `ui-ux-pro-max` no devolvió una coincidencia verificada de fantasía oscura; la dirección tipográfica propia está documentada en `docs/design-notes.md`.
