# DRAGON BALL: GALACTIC CAREER

**The Multiverse Football Experience** — prototipo jugable fan-made, no oficial.

## Ejecutar en local

1. Descomprime el ZIP.
2. Abre una terminal en la carpeta `galactic-career`.
3. Ejecuta un servidor estático, por ejemplo:
   - Python: `python -m http.server 8000`
   - Node: `npx serve .`
4. Abre `http://localhost:8000`.

No abras `index.html` directamente con `file://`: la aplicación usa módulos ES e IndexedDB.

## Publicar en GitHub Pages

Sube **el contenido de esta carpeta** a la rama y carpeta configuradas en GitHub Pages. No requiere compilación ni dependencias. Activa Pages desde Settings → Pages.

## Guardado y copias

- Las carreras se guardan en IndexedDB del navegador.
- En el menú de cada carrera entra en **Gestión de datos** para exportar una carrera o todas.
- El archivo `.galacticbackup` se puede importar desde el menú principal o desde Gestión de datos.
- Para cambiar de dispositivo, exporta en el anterior e importa en el nuevo.
- Borrar los datos del navegador puede eliminar las partidas locales: conserva copias externas.

## Alcance del prototipo

Incluye flujo de creación de carrera, 12 universos, generación de 60 clubes por planeta (20 por división), plantillas de 25 futbolistas generadas bajo demanda, gestión básica de plantilla, tácticas, mercado de demostración, cantera de demostración, avance diario, noticias, finanzas, estadio, calendario, partido 2D de demostración y exportación/importación.

Todavía no equivale al alcance final completo acordado: la simulación integral de todos los 1.080 clubes durante temporadas, ascensos/descensos efectivos, competiciones multiversales completas, negociaciones con IA, editor visual avanzado de personajes/planetas, mapa 3D orbital real y motor táctico profundo necesitan siguientes fases de desarrollo y pruebas. Los retratos de los personajes se cargan desde la API pública Dragon Ball API cuando están disponibles; el resto usa un retrato gráfico de respaldo.

## Tecnologías

HTML, CSS, JavaScript ES modules, IndexedDB, Canvas 2D y Service Worker para PWA.


## Mejoras de plantilla y clubes (v0.3)
- Cada planeta incluido en la base de datos tiene 20 clubes en cada una de sus 3 divisiones (60 por planeta).
- Los calendarios de liga se generan con rivales del mismo planeta y división.
- La selección de universo cambia automáticamente al primer planeta de ese universo, evitando planetas incompatibles.
- La plantilla muestra once titular sobre un campo táctico, suplentes y los 25 jugadores.
- Se ha ampliado el catálogo interno a más de 200 personajes y personajes secundarios de Dragon Ball.
- Los retratos disponibles se cargan desde la API pública Dragon Ball API (58 personajes según su documentación); si no hay imagen o no hay conexión, aparece un retrato gráfico de respaldo. Se necesita conexión a internet para descargar las imágenes.


## v0.3 — Squad & Club Selection Overhaul
- Fixed the team selection click handler: it previously referenced a panel variable outside its scope, preventing club selection.
- Club selector now clearly advertises and displays 20 clubs per division; each planet has three generated divisions (60 clubs).
- FIFA-style pitch lineup has larger character portraits and improved player cards.
- Player detail panel can swap a player between the starting XI and substitutes.
- Character portraits are loaded across multiple API pages with normalized name matching.
- Expanded the Dragon Ball character catalogue to 300+ names across original Dragon Ball, Z, Super, GT, Daima, films and related stories.
- Squads now start with 22 named Dragon Ball characters and 3 generated prospects.
- Transfer market includes the complete unique character catalogue and supports search/filtering.


## Actualización v0.4 — selección de club y retratos
- Selector de clubes reforzado: cada tarjeta tiene acción explícita, estado accesible `aria-pressed`, confirmación visible y selección conservada al avanzar.
- La lista muestra los 20 clubes de la división elegida sin ocultarlos detrás de una caja de altura fija.
- Cada planeta incluido en los datos genera 60 clubes (20 por división); en la selección se muestran los 20 de la división elegida.
- Los retratos disponibles en la API se muestran cuando existe coincidencia. Para el resto se genera un retrato ilustrado original de reserva; no debe confundirse con una imagen oficial ni con una representación canónica exacta.
- El catálogo sigue siendo una selección amplia, no una lista exhaustiva de absolutamente todos los personajes publicados.


## Versión 0.5 — corrección del selector
- Selección de clubes mediante delegación de eventos sobre la lista visible.
- El club elegido queda guardado en el estado del asistente y se marca visualmente.
- El botón Continuar permanece desactivado hasta seleccionar un club existente.
- Validación adicional antes de crear la carrera.
- Mejoras de accesibilidad y diseño adaptable.
- El catálogo de personajes sigue siendo ampliable y no se presenta como exhaustivo.


## v0.6 — hotfix de selección y caché
- Cada tarjeta de club recibe un listener de clic directo.
- Se elimina la dependencia de la delegación de eventos para seleccionar equipos.
- El club seleccionado se guarda en el estado del asistente, se resalta y habilita Continuar.
- Service Worker actualizado a galactic-career-v6, con skipWaiting/clients.claim y eliminación de cachés anteriores para evitar que GitHub Pages siga sirviendo JavaScript antiguo.


## v0.7 — sistema de retratos
- La app consulta primero la API de imágenes de Dragon Ball Wiki Hispano (pageimages) en lotes, con redirecciones y miniaturas.
- Se incorporan alias para nombres localizados y variantes comunes del roster.
- Se mantiene Dragon Ball API como fuente secundaria cuando la wiki no ofrece miniatura.
- Se elimina el avatar genérico de cara humana como fallback: los personajes sin imagen reciben una ilustración placeholder de guerrero anime original, claramente marcada como arte pendiente.
- Se añade atribución visual a Dragon Ball Wiki cuando se muestra una imagen procedente de la wiki.
- Caché y recursos versionados a v0.7.
