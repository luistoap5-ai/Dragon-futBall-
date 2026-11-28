# DRAGON BALL: GALACTIC CAREER v1.4

Actualización del centro de transferencias para acercarlo al mercado de EA SPORTS FC.

## Cambios de esta versión
- Reconstrucción integral de las plantillas al abrir una carrera guardada: se generan de nuevo los 18 jugadores desde el catálogo actual, sin arrastrar atributos, estadísticas individuales, titulares ni jugadores archivados.
- Se conserva el progreso general de cada carrera (temporada, resultados, calendario, presupuesto, club y competiciones), pero se reinician los historiales individuales de plantilla.
- Caché de retratos renovada para volver a resolver las imágenes desde las fuentes actuales.
- Enciclopedia ampliada con evoluciones de Dragon Ball Z, GT y Super, clasificadas por saga/continuidad.
- Valoraciones OVR explícitas por transformación (35–99) para evitar incrementos automáticos incoherentes; no son cifras oficiales.
- Retratos de formas: búsqueda de imagen de la transformación exacta mediante Dragon Ball API y Dragon Ball Wiki; una forma nunca hereda el retrato del estado base.
- Carga progresiva de retratos en la enciclopedia y contador de imágenes disponibles.
- Se excluyen Moro y Granolah del catálogo.
- Nuevo mercado multiversal con panel lateral de filtros.
- Búsqueda por nombre y filtros por universo, planeta conocido, posición, categoría ORO/PLATA/BRONCE, media mínima, potencial mínimo, precio máximo y edad máxima.
- Ordenación por media, potencial, precio, edad y nombre.
- Ficha de ojeador con retrato disponible, atributos, media, potencial, procedencia y oferta de traspaso.
- La compra incorpora la ficha del jugador del mercado a la plantilla, conserva su procedencia y registra el movimiento en noticias y traspasos.
- Los jugadores que ya están en tu plantilla aparecen como no disponibles para evitar duplicados.
- Se ajustó la escala de precios para que las ofertas sean más coherentes con los presupuestos iniciales.
- Caché del service worker actualizada a v1.2.

## Límites de la base de datos
El mercado usa los personajes que están registrados como jugadores en los clubes de `UNIVERSE_TEAMS`. La base actual contiene jugadores de los universos 2, 3, 4, 6, 7, 9, 10 y 11. Los universos 1, 5, 8 y 12 aparecen en el filtro, pero no tendrán resultados hasta que se incorporen futbolistas mortales canon a sus plantillas. No se asignan universos ni planetas inventados: cuando la procedencia planetaria no está registrada se muestra como no especificada.

El sistema de negociación sigue siendo una compra directa al confirmar una oferta; todavía no simula contraofertas del club vendedor, salarios negociados ni preferencias del jugador.

## Instalación
Sustituye el contenido de tu repositorio GitHub Pages por esta carpeta y recarga con Ctrl+F5.

## Imágenes
Los retratos se consultan en Dragon Ball API y Dragon Ball Wiki en tiempo de ejecución. Para una transformación se exige una imagen de esa forma concreta: nunca se sustituye por el retrato del personaje base. La carga del códice es progresiva y guarda las imágenes encontradas en el navegador. La disponibilidad depende de CORS y de que los proveedores mantengan sus endpoints; por eso algunas formas pueden seguir mostrando el marcador de imagen pendiente.
