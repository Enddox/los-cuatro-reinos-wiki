# Plan: Wiki de desarrollo · Los Cuatro Reinos

## Objetivo

Mantener en `D:\Godot\Bestiario` una wiki interna de desarrollo de Los Cuatro Reinos, un videojuego que aún no ha empezado a producirse. La wiki reparte en páginas separadas las criaturas, reglas, comercio, equipamiento, armonía y caos, monstruos e ideas documentadas por el equipo, con el estado de desarrollo visible, las dudas pendientes centralizadas en «Por aclarar» y las decisiones descartadas registradas. Es solo texto, sin imágenes.

## Decisiones

- **Stack**: React 19 + TypeScript + Vite, CSS propio con tokens; sin backend.
- **Páginas**: Inicio, Criaturas, Reglas, Comercio, Equipamiento, Armonía y caos, Monstruos, Ideas y Por aclarar, con dirección propia (`?pagina=...`). Los enlaces antiguos de filtros o criaturas resuelven a Criaturas.
- **Cooldown**: cada habilidad indica los turnos que tarda en volver a estar disponible («Cooldown: 2 turnos» o «Cooldown: sin dato»). En los datos es el campo `cooldown` de `Ability`.
- **Reglas**: quedan 3 vigentes (defender y empujar; dado en zona limpia; pedir pociones una vez por jugada). Se descartaron «revisar una cosa dos veces», el uso del Abismo (retirado por ahora) y el modificador de Intimidación y Carisma. «Cárcel de los magos» pasa a poder lanzarse al enemigo o usarse como contraataque si está en rango.
- **Comercio**: el Reino no es una parcela, sino ser rey de un reino (solo uno a la vez); las ganancias por turno son de lo que ya es tuyo. Las casas sirven para reclutar NPC y tenerlos en reserva; no generan oro. Precios sin «al vender» = compra; pérdida al morir por nivel (sustituye al 25 % fijo).
- **Monstruos**: escalado por nivel con tope de 10 500 de vida para épicos; nivel de clase máximo 5 con una habilidad por nivel, XP de monstruos y barra de clase separada de la del personaje.
- **Datos**: `src/data/monsters.ts` (40 criaturas volcánicas y unión `MONSTERS`), `src/data/arcticMonsters.ts` (40 criaturas árticas) y `src/data/wiki.ts`. Las cifras se conservan; lo que sigue sin decidir se centraliza en `PENDING_GROUPS` y se muestra en la página «Por aclarar» con contexto y preguntas concretas.
- **Bestiario ártico**: 40 criaturas nuevas (10 por rango) con `region: 'artica'`, afinidad Hielo añadida, pasivas, debilidades, defensa inicial del Mamut invernal y filtro por zona (`?zona=artica`). El resumen pasa a 80 criaturas, 7 afinidades y 198 habilidades.
- **Navegación**: `WikiLink` con URLs reales; cambio de página con `pushState`, filtros con `replaceState`, artículo desde lista con `pushState`. Al cambiar de página se vuelve arriba y el foco pasa a `<main>`.
- **Sin imágenes**: solo texto, tipografía, tablas y CSS; los únicos SVG son iconos funcionales de interfaz.
- **Tema oscuro de bajo brillo**: fondo carbón cálido, texto marfil suave, acentos terracota y oro apagado, sin degradados luminosos; pensado para no quemar la vista.

## Tareas

1. **Contenido de la wiki** — integrar reglas, comercio, equipamiento, armonía y caos, monstruos e ideas; aplicar aclaraciones y descartes; definir preguntas abiertas.
2. **Estructura de páginas** — estado `pagina` en la URL, cabecera con pestañas, índice de secciones, páginas de documentación, «Por aclarar» y estilos de tablas, notas y tarjetas.
3. **Pruebas** — unitarias de contenido y URL; E2E de navegación, datos de cada página, preguntas abiertas, artículo, responsive y Axe.
4. **Documentación y verificación** — README, notas de diseño, capturas y `npm run verify`.

## Criterios de aceptación

- [x] Existen nueve páginas navegables con URL propia, pestaña activa e historial.
- [x] El cooldown se documenta en guía, portada, artículos y documentación como «Cooldown: N turnos».
- [x] Reglas descartadas fuera de la lista vigente y registradas aparte; «Cárcel de los magos» aclarada; Abismo retirado.
- [x] Reino explicado como título de rey y no como parcela; casas explicadas como reserva de NPC.
- [x] Las 18 dudas abiertas están en la página «Por aclarar», agrupadas, con contexto, preguntas concretas y enlace a su sección.
- [x] El bestiario ártico está integrado con filtro por zona, etiquetas de zona, pasivas y debilidades; sus afinidades propuestas quedan anotadas en «Por aclarar».
- [x] No hay imágenes; las criaturas y las ideas muestran su estado.
- [x] `npm run verify` termina sin errores (30 unitarias + 11 E2E + build).
