# Notas de diseño

## Dirección visual: wiki de desarrollo de solo texto

La wiki interna usa un tema oscuro de bajo brillo, como un códice nocturno: fondo de carbón cálido, texto marfil suave (nunca blanco puro) y acentos en terracota y oro apagados. No hay degradados luminosos ni halos de color, y tampoco imágenes, dibujos ni ilustraciones. Lo que separa unas páginas de otras es la tipografía, la composición, las tablas y las etiquetas de estado.

La dirección se apoya en tres voces:

- **Cinzel** para títulos, numerales romanos, iniciales y portada.
- **EB Garamond** para todo lo que se lee: relatos, reglas, descripciones, tablas, notas y pie.
- **Inter** para controles, navegación y etiquetas pequeñas; **JetBrains Mono** para números de artículo, ideas y contadores.

Las fuentes se sirven desde el propio proyecto con Fontsource, sin peticiones a CDN.

`ui-ux-pro-max` se consultó con la intención «dark fantasy bestiary monster compendium game guide». El resultado principal recomendaba minimalismo suizo, verde y oro sobre azul oscuro; la búsqueda de estilo devolvió sobre todo OLED, ciberpunk y neumorfismo. Ninguna coincidía con una wiki de texto. Se mantuvo la metodología de la skill (jerarquía, contraste, foco, chips con estado, estados vacíos, movimiento reducido) y se definió una paleta propia oscura de carbón, marfil y terracota.

El tema es siempre oscuro (`color-scheme: dark`, `theme-color: #1c1b19`). Se retiraron los degradados radiales de la portada, las cabeceras de página y el cuerpo; las tarjetas usan superficies apenas más claras que el fondo, las líneas estructurales son tenues y las sombras son negras. Los acentos y los colores de rango, afinidad y estado están elegidos para superar 4.5:1 sobre el papel y las tarjetas sin resultar estridentes. Las animaciones de entrada solo mueven (`transform`), sin fundidos de opacidad, para que el contraste no baje a mitad de la transición.

### Tokens principales (`src/styles/tokens.css`)

| Uso | Token | Valor |
|---|---|---|
| Fondo | `--paper` | `#1c1b19` |
| Superficie | `--paper-light` | `#252320` |
| Fondo profundo | `--paper-deep` | `#161513` |
| Superficie elevada | `--paper-raised` | `#2c2925` |
| Texto | `--ink` | `#ddd7cb` |
| Texto secundario | `--ink-soft` | `#c4bcae` |
| Texto atenuado | `--ink-muted` | `#a39b8d` |
| Texto tenue | `--ink-faint` | `#958d80` |
| Acento terracota | `--rubric` | `#d3917d` |
| Acento claro | `--rubric-deep` | `#e6ab99` |
| Oro de texto | `--gold` | `#c6a978` |
| Común | `--rank-comun` | `#8fae8b` |
| Raro | `--rank-raro` | `#82b5d8` |
| Épico | `--rank-epico` | `#b7a0e2` |
| Alpha | `--rank-alpha` | `#d99f68` |
| Idea | `STATUSES.idea.color` | `#d6a25c` |
| Pendiente | `STATUSES.pendiente.color` | `#82b5d8` |
| En desarrollo | `STATUSES['en-desarrollo'].color` | `#b7a0e2` |
| Implementado | `STATUSES.implementado.color` | `#8ec184` |
| Hielo | `ELEMENTS.hielo.color` | `#9ec9e6` |

Los colores de rango, afinidad y estado nunca van solos: se acompañan de numeral, nombre escrito o punto de color según el caso.

## Arquitectura de páginas

La wiki tiene nueve páginas con dirección propia (`?pagina=...`; Inicio se sirve en `/`). La cabecera fija ocupa dos filas: la primera con la marca y el botón «Criatura al azar»; la segunda con las pestañas de página. En pantallas estrechas la fila de pestañas se desplaza en horizontal y mantiene visible la pestaña activa.

| Página | Contenido | Componente |
|---|---|---|
| Inicio | Portada, aviso de estado e índice de secciones. | `Hero` + `WikiHome` en `App` |
| Criaturas | Categorías por rango, afinidad y zona, guía, buscador, filtros y catálogo de 80 artículos (40 volcánicos y 40 árticos). | `WikiCategories`, `HowToRead`, `FilterBar`, `MonsterGrid` en `App` |
| Reglas | 3 reglas vigentes, «Cárcel de los magos» y decisiones descartadas. | `src/pages/ReglasPage.tsx` |
| Comercio | Compra, venta, servicios, parcelas, casas, reino y pérdida al morir. | `src/pages/ComercioPage.tsx` |
| Equipamiento | Precios de compra y reducción porcentual de armaduras. | `src/pages/EquipamientoPage.tsx` |
| Armonía y caos | 8 objetos especiales en dos sendas. | `src/pages/ArmoniaCaosPage.tsx` |
| Monstruos | Escalado por nivel, dinero por categoría y nivel de clase. | `src/pages/MonstruosPage.tsx` |
| Ideas | Backlog de 15 ideas, ideas repentinas y música para clases. | `src/pages/IdeasPage.tsx` |
| Por aclarar | 18 preguntas abiertas con contexto, preguntas y enlace a su sección. | `src/pages/PorAclararPage.tsx` |

Los datos de las páginas de documentación y de las preguntas abiertas viven en `src/data/wiki.ts`: metadatos de página, reglas vigentes y descartadas, precios, armaduras, objetos, tablas de monstruos, ideas y notas. Las criaturas viven en `src/data/monsters.ts` (40 volcánicas) y `src/data/arcticMonsters.ts` (40 árticas); `MONSTERS` las une. Los componentes solo se encargan de la presentación.

## Decisiones de interacción

- **Enlaces internos reales.** `WikiLink` genera un `href` (`./` o `?pagina=...`) y, en un clic normal, cambia de página sin recargar. Con Ctrl, Cmd, clic central o clic derecho se puede abrir en otra pestaña.
- **URL como estado.** `src/lib/urlState.ts` gestiona `pagina`, `q`, `rango`, `elemento`, `zona` y `criatura`. Cambiar de página usa `pushState`; filtrar usa `replaceState`; abrir un artículo desde una lista usa `pushState` para que Atrás lo cierre. Los enlaces antiguos sin `pagina` que traen filtros o una criatura se resuelven como Criaturas.
- **Tres filtros y una barra en tres filas.** La barra de Criaturas separa búsqueda + rango, afinidad + contador, y zona (Ambas zonas, Volcánica-desértica, Ártica). Los contadores de rango, afinidad y zona se recalculan con los otros filtros activos, y las categorías de la portada de la sección permiten entrar por cualquiera de los tres ejes. El botón «Ambas zonas» evita repetir el texto «Todas» del filtro de afinidad.
- **Zona visible en tarjeta y artículo.** Cada tarjeta muestra una etiqueta de zona junto a sus afinidades y cada artículo la incluye en las insignias y en «Datos de campo».
- **Portada y artículo.** Abrir el artículo destacado desde Inicio conserva `pagina=inicio`; al cerrarlo se vuelve a la portada. Abrir una criatura al azar desde otra página mantiene esa página de fondo.
- **Foco al cambiar de página.** El efecto de `App` desplaza la vista arriba y lleva el foco a `<main>` cuando cambia `pagina`. El foco de los artículos sigue las reglas del diálogo nativo: entra en el título al abrir, se queda en el diálogo al tabular y vuelve al control de origen al cerrar.
- **Tarjeta completa clicable.** El botón del título se estira con `::after` sobre toda la tarjeta; el nombre visible forma parte del nombre accesible («Dragón anciano, abrir artículo»).
- **Categorías como enlaces reales.** Cada categoría es un `<a href="#codice">` que aplica el filtro y lleva al índice de criaturas.
- **Búsqueda diferida.** `useDeferredValue` separa el valor del campo de la lista filtrada; el índice incluye nombre, rango, afinidades, estado de desarrollo, habilidades, botín, historia, rasgos y hábitat.
- **Dudas centralizadas y notas locales.** Las páginas muestran notas «Por aclarar» junto al dato afectado; además, la página «Por aclarar» reúne todas las preguntas con su contexto, sus preguntas concretas y un enlace «Ver en …» a la sección de origen.
- **Tablas adaptables.** Las tablas anchas (armaduras, escalado) se desplazan dentro de su propio contenedor en móvil; la página no desborda horizontalmente.
- **Atajo `/`:** lleva el foco al buscador cuando se está en Criaturas, no se escribe en un campo y no hay un artículo abierto.

## Cooldown

Cada habilidad muestra su **cooldown**: los turnos que tarda en volver a estar disponible después de usarla. La guía de lectura lo explica, la portada habla de «tiempos de cooldown» y cada pastilla de habilidad muestra `Cooldown: 2 turnos` o `Cooldown: sin dato`. En los datos, el campo `cooldown` de `Ability` guarda esos turnos (`null` cuando el manuscrito no indica la cifra).

Las habilidades marcadas como pasivas (`passive: true`, campo opcional de `Ability`) llevan la pastilla «Pasiva», no cuentan como cooldown faltante y el buscador indexa «pasiva». En el bestiario ártico, «Ef: N» se registra como cooldown y las duraciones («Dura N turnos») se conservan en la descripción. El artículo del Mamut invernal muestra además su tabla de defensa inicial y los artículos con debilidades explícitas tienen un bloque «Debilidades» en la columna lateral.

## Estados de desarrollo

Las criaturas usan `ImplementationStatus` (`idea`, `pendiente`, `en-desarrollo`, `implementado`) con etiquetas y descripciones en `STATUSES`. Todas empiezan en `idea` y el estado aparece en la tarjeta, en la cabecera del artículo, en su columna lateral y en el buscador.

La página Ideas conserva el estado literal del mensaje del equipo: `Idea` o `Hecho`. «Debilidades de cada clase» es la única marcada como «Hecho»; las otras 14 son ideas. Se muestran con la misma etiqueta visual, pero no se mezclan con los estados de implementación de las criaturas. Qué significa exactamente «Hecho» está en «Por aclarar».

## Aclaraciones aplicadas y descartes

- **Cooldown:** turnos que tarda una habilidad en volver a estar disponible después de usarla.
- **Reglas descartadas:** «revisar una cosa dos veces» y «usar el Abismo una vez cada 10 niveles» (el Abismo se retira del juego por ahora). De la regla de pociones se descartó el modificador de Intimidación y Carisma; se mantiene solo la parte clara: pedir pociones a aventureros y vendedores una vez por jugada. Las reglas vigentes se renumeraron del 1 al 3 y las descartadas quedan en un bloque propio.
- **Cárcel de los magos:** se lanzaba; ahora puede lanzarse al enemigo durante el turno propio o usarse como contraataque cuando el enemigo ataca, siempre que esté en rango. El equipo lo aclaró; los valores numéricos siguen en «Por aclarar».
- **Precios:** sin «al vender» = compra; con «al vender» = venta. Las gemas sin etiqueta siguen el criterio de la lista de gemas.
- **Muerte:** tabla por nivel; sustituye al 25 % fijo del manuscrito.
- **Escalado:** porcentajes por nivel de la criatura; los épicos tienen un tope de 10 500 de vida.
- **Nivel de clase:** máximo 5, una habilidad por nivel (5 habilidades). Se empieza con 100 de experiencia y se sube 50 por nivel. La XP de clase sale de los monstruos; la barra de nivel del personaje es independiente.
- **Reino:** no es una parcela; es ser rey de un reino (solo uno a la vez). Las ganancias «por cada turno de juego» son de cosas que ya son tuyas y producen oro en cada turno. Como rey: 50 000 oro por turno y 20 % de cada venta en tiendas.
- **Casas:** sirven para reclutar NPC del mundo y alojarlos como reserva cuando no se quieren en la party. El texto no les asigna ingresos por turno.
- **Bestiario ártico:** se añadieron las 40 criaturas de Danilo para la zona ártica (10 por rango). Se añadió la zona `artica`, la afinidad Hielo y los efectos Congelación, Sueño, Invisibilidad, Robo e Hipnosis. Las afinidades de las criaturas árticas son una propuesta temática de la wiki porque el original no las trae; «c.d.o» no se cuenta como botín de objeto; las debilidades solo se muestran cuando el texto las indica. Los textos se corrigieron con `humanizer` sin cambiar cifras ni mecánicas.

## Preguntas abiertas («Por aclarar»)

`PENDING_GROUPS` en `src/data/wiki.ts` contiene 18 entradas agrupadas en Reglas (2), Comercio y reino (4), Equipamiento (1), Armonía y caos (2), Monstruos (2), Bestiario ártico (3), Gremios (1) e Ideas (3). Cada entrada tiene:

- `context`: lo que el texto ya dice o lo que el equipo ya aclaró.
- `questions`: al menos dos preguntas concretas, redactadas para que el equipo pueda responderlas sin leer todo el historial.
- `source`: la página donde vive el dato, enlazada como «Ver en …».

Las preguntas cubren: alcance de «No se puede defender y empujar»; valores de «Cárcel de los magos»; tramos de pérdida al morir y niveles superiores a 50; condiciones de taberna, carroza, contratar, soborno e impuestos; acceso al Reino y alcance del 20 %; probabilidades de robo y mejora del vendedor; armaduras legendarias y acumulación de porcentajes; moneda de los «pts», mejoras y efectos de la armadura del caos; diferencia entre monturas; requisitos y habilidades del nivel de clase; valores base del escalado y legendarios; afinidades del bestiario ártico; habilidades sin «Ef», pasivas y términos como «smash», «Pierce» o «editable»; botín de Rey draug y rareza de Saliva escarchada; lista completa de gremios y clases; significado de «Hecho»; «Mini mapas» en las islas flotantes; y qué es «Rango de clases».

## Leyes de UX aplicadas

- **Hick:** nueve pestañas claras y un índice en la portada; dentro de Criaturas, tres filtros acotados (rango, afinidad y zona) y una búsqueda libre.
- **Miller y chunking:** 80 criaturas en 4 rangos de 20 (10 volcánicas y 10 árticas por rango); cada página de documentación divide su contenido en bloques; las 18 preguntas abiertas se agrupan por área.
- **Proximidad:** cada nota va junto al dato que matiza y cada pregunta abierta enlaza a su sección de origen.
- **Similitud y consistencia:** todas las páginas comparten cabecera, notas, tablas y tarjetas; todas las criaturas repiten la misma estructura.
- **Prägnanz:** una idea, objeto o criatura protagonista por entrada, sin adornos que compitan con el texto y el estado.
- **Fitts:** tarjetas completas como objetivo de clic, botones de 40 px en escritorio y 44 px en punteros táctiles, cierre de artículo siempre en la misma esquina.
- **Feedback:** estados hover, active y focus visibles; `aria-pressed` en filtros, `aria-current="page"` en la navegación y `aria-live="polite"` en el contador de resultados.
- **Reconocimiento antes que recuerdo:** cada página tiene su pestaña siempre visible; las tablas llevan encabezados; las etiquetas de efecto, botín y estado usan palabras además de color.
- **Prevención de errores:** los valores imposibles en la URL se descartan; las dudas se marcan; «Limpiar filtros» solo aparece cuando hay filtros activos.

## Accesibilidad

- Un solo `<h1>` por página (`PageHead` en las secciones, portada en Inicio), enlace «Saltar al contenido» y jerarquía de encabezados por secciones; los títulos de tarjeta son `<h4>`.
- Navegación de páginas con `<nav aria-label="Páginas de la wiki">` y `aria-current="page"` en la activa.
- Tablas semánticas con `<th scope="col">`, `<th scope="row">` y nombre accesible mediante `aria-labelledby`.
- `<dialog>` con `aria-labelledby` al título de la criatura; al cambiar de artículo mediante un vínculo, el nombre accesible del diálogo cambia con ella.
- Botones nativos para filtros y acciones; enlaces nativos para páginas, categorías y preguntas abiertas; `aria-pressed` en chips; etiqueta asociada al buscador; `aria-label` en botones con solo icono.
- Etiquetas de estado con texto visible y `title` descriptivo; nunca dependen solo del color.
- Iconos funcionales decorativos con `aria-hidden="true"`; no hay imágenes de contenido.
- `prefers-reduced-motion` desactiva animaciones de entrada, transformaciones de hover y desplazamiento suave.
- Axe (WCAG 2.0/2.1 A y AA) se ejecuta en las nueve páginas y en los artículos de Reina ciempiés (volcánico) y Mamut invernal (ártico, con debilidades y defensa inicial en el margen). No se hizo una prueba manual con lector de pantalla.

## Auditoría de datos

- **Criaturas:** 80 artículos (40 volcánicos y 40 árticos), 20 por rango (10 por zona y rango), todos en estado `idea`; 198 habilidades (98 árticas): 25 habilidades activas sin cooldown indicado (11 volcánicas y 14 árticas), 3 pasivas y 100 con cooldown; 118 botines (59 árticos; 4 sin nivel de rareza; 2 criaturas sin botín: Gran wyvern y Rey draug).
- **Afinidades:** Tierra (33), Fuego (20), Veneno (17), Maldición (16), Viento (7), Humo (1) e Hielo (19). Una criatura puede tener varias. Las afinidades árticas son una propuesta temática de la wiki y están en «Por aclarar».
- **Zonas:** volcánica-desértica (40) y ártica (40). Cada tarjeta y artículo muestra su zona; la barra y las categorías permiten filtrar por ella.
- **Reglas:** 3 reglas vigentes, 1 cambio de combate («Cárcel de los magos») y 3 decisiones descartadas.
- **Comercio:** 11 precios de compra, 5 servicios o costes, 3 precios de venta de objetos, 7 gemas, 3 parcelas (tiendas, casas y gremios), 2 fuentes de ingreso por parcela (gremios y tiendas), 4 niveles de mejora del vendedor, 5 tramos de pérdida al morir y el bloque independiente del Reino (50 000 oro/turno y 20 % de ventas en tiendas).
- **Equipamiento:** 4 precios de compra y 7 piezas de armadura × 3 rarezas.
- **Armonía y caos:** 4 objetos de armonía y 4 del caos.
- **Monstruos:** 4 filas de escalado, 4 categorías de dinero y 5 rarezas de XP.
- **Ideas:** 15 ideas del juego (1 hecha, 14 ideas), 3 ideas repentinas y 3 canciones para clases.
- **Por aclarar:** 18 preguntas en 8 grupos, cada una con contexto y al menos 2 preguntas concretas.
- Los textos conservan las cifras de los mensajes originales: porcentajes, casillas, turnos, metros, precios, probabilidades y límites.

## Verificación

- `npm run typecheck`: sin errores.
- `npm test`: 30 pruebas superadas.
- `npm run test:e2e`: 11 pruebas superadas en Chromium; incluyen navegación entre páginas, filtros por rango/afinidad/zona, artículo con cooldown y pasivas, bestiario ártico, datos de cada sección, reglas descartadas, Reino y casas, las 18 preguntas abiertas, Axe en las nueve páginas y en dos artículos, ausencia de imágenes y mediciones a 375, 768, 1024 y 1440 px.
- `npm run build`: build de producción correcto.
- Capturas revisadas: portada e índice, Criaturas, artículo, Reglas, Comercio, Equipamiento, Armonía y caos, Monstruos, Ideas, Por aclarar, móvil y tableta.
