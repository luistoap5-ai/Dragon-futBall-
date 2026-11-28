# DRAGON BALL: GALACTIC CAREER — v1.0

Fan-made juego de gestión futbolística ambientado en Dragon Ball. No oficial ni afiliado a los titulares de la franquicia.

## Novedades v1.0
- Plantilla con once titular sobre el campo y suplentes seleccionables. Abre la ficha de cualquier suplente y pulsa **Añadir al 11 titular** para intercambiarlo con un jugador de la misma posición (o con el último puesto disponible).
- Fichas de jugador con atributos, potencial, contrato y transformaciones.
- Calendario mensual en cuadrícula real, con navegación entre meses, fecha actual, jornadas y acceso al partido desde el evento.
- Mercado de fichajes rediseñado con filtros, valores estimados y ventana de oferta/negociación.
- Carga de retratos por lotes desde Dragon Ball Wiki Hispano, búsqueda secundaria y Dragon Ball API, con caché local para evitar repetir consultas.
- Nueva versión de caché del service worker para que GitHub Pages actualice los archivos.

## Imágenes
La aplicación intenta resolver los retratos desde las fuentes remotas en el navegador. La disponibilidad depende de que las APIs externas permitan la consulta CORS y de que cada personaje tenga una imagen asociada. Si la fuente no proporciona un retrato o bloquea la petición, se muestra una ficha de ausencia clara en lugar de una cara genérica. Por tanto, no se puede prometer que el 100% de imágenes remotas carguen en todos los navegadores.

## Instalación
1. Descomprime el ZIP.
2. Sube el contenido de `galactic-career/` a la raíz del repositorio de GitHub Pages (o sustituye los archivos anteriores).
3. Espera a que Pages publique los cambios.
4. Haz una recarga completa (Ctrl+F5). Si la app conserva recursos antiguos, cierra y vuelve a abrir la pestaña para que se active el nuevo service worker.

## Guardado
Las carreras se guardan en IndexedDB del navegador. Exporta una copia desde **Gestión de datos** antes de cambiar de dispositivo o borrar datos del navegador.
