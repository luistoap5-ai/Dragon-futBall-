# DRAGON BALL: GALACTIC CAREER v0.9

**The Multiverse Football Experience** — prototipo jugable fan-made, no oficial.

## Novedades v0.9

- Primera implementación funcional de la Copa Interuniversal: ocho universos participantes, dos grupos, clasificación, semifinales y final.
- La carrera del usuario representa a su universo en la Copa cuando ese universo participa.
- Se han corregido transliteraciones de la jerarquía divina, incluidos Mosco, Khai, Agu y Martine.
- Se han reorganizado los clubes para evitar copiar el mismo equipo completo entre las dos divisiones; las plantillas reflejan grupos de personajes del Torneo del Poder.

## Cambios heredados de v0.8

- Consejo divino con las tríadas de los doce universos: Kaioshin, Dios de la Destrucción y Ángel.
- Gran Sacerdote y Zeno aparecen en la jerarquía superior; no se mezclan con las plantillas de futbolistas.
- Cada universo tiene estructura de liga propia con dos divisiones.
- Se han eliminado los 1.080 clubes planetarios generados automáticamente y los futbolistas de relleno.
- Hay 18 clubes iniciales construidos a partir de grupos de personajes identificados del Torneo del Poder. Los universos 1, 5, 8 y 12 quedan sin clubes mortales hasta que haya personajes suficientes y verificables; no se rellenan con inventados.
- El mercado se limita a los personajes de las plantillas canon disponibles.
- Se elimina el avatar de guerrero genérico: si la wiki/API no proporciona imagen, se muestra una ficha de imagen pendiente con iniciales.
- La Copa Interuniversal pasa a ser la competición principal del multiverso; la liga local es la vía de clasificación.
- Service Worker actualizado a v0.8 para evitar que GitHub Pages siga mostrando la caché antigua.

## Ejecutar en local

1. Descomprime el ZIP.
2. Abre una terminal en la carpeta `galactic-career`.
3. Ejecuta un servidor estático, por ejemplo `python -m http.server 8000`.
4. Abre `http://localhost:8000`.

No abras `index.html` directamente con `file://`: la aplicación usa módulos ES e IndexedDB.

## Publicar en GitHub Pages

Sube **el contenido de esta carpeta** a la rama y carpeta configuradas en GitHub Pages. No requiere compilación ni dependencias. Activa Pages desde Settings → Pages.

## Guardado y copias

- Las carreras se guardan en IndexedDB del navegador.
- En **Gestión de datos** puedes exportar o importar partidas.
- Conserva copias externas antes de borrar los datos del navegador.

## Límites conocidos de esta versión

- El catálogo de equipos mortales es deliberadamente reducido. Los universos 1, 5, 8 y 12 no tienen todavía equipos de mortales identificados en la base de esta versión, por lo que no se inventan clubes para ellos.
- En varios universos solo existe un club canon por división. La generación de calendarios necesita al menos dos clubes rivales en la misma división; esas ligas todavía requieren ampliar el catálogo antes de simular una temporada completa.
- La Copa Interuniversal está presentada como competición principal y tiene su estructura de clasificación prevista, pero el motor completo de grupos, eliminatorias y ascensos/descensos aún necesita desarrollo.
- Las imágenes se consultan desde Dragon Ball Wiki Hispano y Dragon Ball API cuando hay conexión. No se garantiza una imagen para cada personaje; cuando no existe, la ficha lo indica expresamente en lugar de inventar un retrato.
- Los nombres de las deidades pueden variar según la transliteración o el doblaje. Se ha normalizado una forma para el juego.

## Tecnologías

HTML, CSS, JavaScript ES modules, IndexedDB, Canvas 2D y Service Worker.


## Límites conocidos de v0.9

- La Copa Interuniversal se simula de forma automática en esta versión; todavía no permite jugar cada encuentro ni gestionar tácticas de la competición.
- La composición de clubes es una adaptación deportiva fan-made de facciones y participantes canon, no clubes oficiales nombrados en la serie.
- Los universos 1, 5, 8 y 12 no tienen clubes mortales nombrados en el catálogo actual; no se rellenan con personajes inventados.
- Las dos divisiones están definidas, pero varias ligas todavía necesitan más clubes canon para una temporada completa con ascensos y descensos.
