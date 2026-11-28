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

## Alcance de esta primera versión

Incluye flujo de creación de carrera, 12 universos, generación de 60 clubes por universo (720 en total), plantillas de 25 futbolistas generadas bajo demanda, gestión básica de plantilla, tácticas, mercado de demostración, cantera de demostración, avance diario, noticias, finanzas, estadio, calendario, partido 2D de demostración y exportación/importación.

Todavía no equivale al alcance final completo acordado: la simulación integral de 720 clubes durante temporadas, ascensos/descensos efectivos, competiciones multiversales completas, negociaciones con IA, editor visual avanzado de personajes/planetas, mapa 3D orbital real y motor táctico profundo necesitan siguientes fases de desarrollo y pruebas. Las presentaciones visuales de personajes son representaciones tipográficas originales; no se incluyen ilustraciones oficiales de Dragon Ball.

## Tecnologías

HTML, CSS, JavaScript ES modules, IndexedDB, Canvas 2D y Service Worker para PWA.
