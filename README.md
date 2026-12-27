# THE LAST SIGNAL — 404 · Alpha 0.5
La voz de las tres y diecisiete. Prototipo breve en español. Contiene luces fluctuantes.
## Alpha 0.5 · El último abonado

Elige **Nueva partida** para la campaña ampliada o **Versión breve** para la ruta de 0.4. Las dos usan la misma ranura. Continuar con un guardado antiguo mantiene el recorrido breve. Iniciar una partida reemplaza ese guardado.

**Duración objetivo de la primera partida completa: 90 minutos.** Es una previsión de diseño. Todavía no hay una medición con jugadores. La duración real depende de la lectura, la exploración, los intentos y las ayudas utilizadas. No hay temporizadores que impidan avanzar. Los tiempos de los relojes de arena y del puente son internos a esos puzles.

### Cómo investigar

Lee los cuatro fragmentos de cada expediente en el orden que prefieras. Usa los detalles de la historia para reconstruir la cronología. El mecanismo de cada expediente se activa cuando encajan las cuatro piezas. Puedes deshacer, reiniciar, pedir una pista calculada desde tu posición o saltar el mecanismo sin perder la decisión narrativa. En el reloj, «Marcar inicio» pone el contador a cero sin afectar a la arena.

El botón Guardar y salir vuelve al escenario. Interactúa de nuevo con el mismo lugar para retomar la investigación. Tras recargar, selecciona Continuar y vuelve a interactuar. En pausa, Expedientes permite consultar los testimonios. Al acabar, abre Después del turno para leer las consecuencias. La elección del pozo y las tres respuestas finales siguen disponibles.

### Distribución prevista para ajustar el ritmo

| Tramo | Minutos de diseño |
|---|---:|
| Control y el teléfono de Laia | 10 |
| Clínica y el reloj | 11 |
| Radio y la comida familiar | 10 |
| Bombas, archivo y las cartas | 12 |
| Abril y el comedor | 12 |
| Galería, cavidad y regreso | 13 |
| La declaración en el pozo | 11 |
| La llamada y el epílogo | 11 |

Pausa y el final muestran tiempo de partida. Incluye la lectura con la ventana activa, excluye la pausa y las pestañas ocultas. Es un contador local aproximado, sin telemetría remota. Para calibrar la duración, registra el tiempo de llegada a cada bloque y los saltos utilizados en primeras partidas sin guía.

El contenido de los casos está en casos.ts y las reglas de los ocho mecanismos en mesas.ts. Para generar game.js usa el comando indicado en Desarrollo. El juego compilado incluye ambos módulos. La comprobación de la campaña completa con bash run.sh usa un solucionador y no sirve para estimar la duración humana. node resume.cjs comprueba en un navegador táctil emulado que se puede recuperar un expediente a medias.

Descomprime el ZIP y abre index.html con un navegador moderno con WebGL 2. El guardado depende del almacenamiento local del navegador y puede variar al abrir archivos locales. Nueva partida sobrescribe el único guardado.

WASD mueve, flechas izquierda y derecha giran, clic en el escenario activa el ratón, E interactúa y P pausa. En móvil se recomienda horizontal. Si no aparece la acción, retrocede un paso y mira al objeto. Tras reproducir la cinta, gira media vuelta y vuelve por la misma puerta.

## GitHub Pages
Sube el contenido de esta carpeta a la raíz del repositorio THE-LAST-SIGNAL-404. En Settings → Pages selecciona Deploy from a branch, main y / (root). El juego compilado incluye Three.js. No requiere servidor de aplicaciones ni claves.

## Desarrollo
Con Node 24 ejecuta npm ci y después npx esbuild game.ts --bundle --minify --outfile=game.js.
Para reproducir el recorrido en Linux, sirve la carpeta superior mediante python3 -m http.server 8091 y desde el proyecto ejecuta node qa.cjs. La prueba usa Chromium con tiempo simulado y omite el renderizado para comprobar la lógica. Requiere un entorno aislado para el navegador sin sandbox. No mide rendimiento.

## Alcance
Once zonas entre dos plantas y un recuerdo jugable, diecinueve objetivos de exploración, tres puzles de la ruta original más ocho investigaciones, una decisión y tres desenlaces con variantes. Los diálogos y grabaciones se leen en pantalla. El sonido es ambiental y de interacción. Dos personajes con esqueletos articulados y animación procedural por segmentos rígidos. Sin doblaje ni captura de movimiento. Pendientes las pruebas en dispositivos físicos y la campaña extendida.

## Alpha 0.2
El guardado de 0.1 se conserva por separado porque ha cambiado la secuencia de objetivos. Para acceder a la segunda planta, vuelve desde Clínica a Control y sigue hasta el ascensor al fondo. En la planta inferior mantén el centro del pasillo al regresar desde el pozo. Los muebles tienen colisión. Hay que acercarse y mirar hacia el objetivo para interactuar.

## Pruebas
Con las dependencias instaladas, bash run.sh sirve la carpeta superior temporalmente y ejecuta el recorrido automatizado. node devices.cjs abre el juego local en Chromium con emulación táctil y un mando virtual. Las pruebas usan fotogramas controlados. No miden FPS ni latencia física.

Para comprobar un móvil o mando real, abre comprobar.html desde el mismo sitio HTTPS. Verifica WebGL 2, gira la pantalla y apoya dos dedos en la zona de prueba. Con el mando conectado pulsa un botón y verifica ejes y botones. La asignación prevista para mandos estándar es 0 para aceptar, 9 para pausa, 12 a 15 para cruceta y ejes 0 a 3 para los sticks. Comprueba también dentro del juego el desplazamiento simultáneo con giro y la reanudación tras bloquear el teléfono. Esta página funciona sin enviar información a un servidor.

## Alpha 0.3 · Dirección de cámara y terror ambiental
Esta revisión mantiene los trece objetivos y las partidas de 0.2 en el mismo origen web. Para ver todas las secuencias empieza una partida nueva. Esto sobrescribe el progreso de ese origen. El almacenamiento de archivos locales puede variar según la ruta y el navegador.

Los planos se generan en tiempo real mientras lees. Avanza cuando quieras con el botón de diálogo. Hay movimientos de cámara, sonidos súbitos y cambios de luz. Las escenas incluyen primeros planos de personajes, el magnetófono, la cama, el geófono y dos variantes de la vuelta a Bombas. Fíjate en el tablón de Control y en el monitor de la clínica cuando regreses.

El ZIP incluye el juego compilado, el código fuente, las pruebas y QA.txt. Para GitHub Pages basta con index.html, game.js, turno.mp3, eco.mp3, THREE-LICENSE.txt y comprobar.html. Para reproducir las comprobaciones adicionales de la decisión alternativa ejecuta node branches.cjs tras instalar dependencias. Los archivos shots.cjs y phone.cjs generan imágenes de prueba en el directorio superior con puntos de control simulados. Las pruebas automatizadas emplean Chromium aislado con renderizado por software y no certifican el rendimiento en dispositivos físicos.

## Alpha 0.4 · El turno de abril
Para acceder al recuerdo, lee las actas en Archivo antes de rebobinar la cinta. Una partida de 0.3 que ya pasó ese punto puede continuar directamente al final. Para ver el recuerdo en ese caso tendrás que iniciar otra partida. Se conserva un único guardado en cada origen.

- F enciende y apaga la linterna con sombras. I abre el inventario.
- En pantalla táctil usa F y Bolsa. Juega en horizontal para ver más escenario.
- Mando estándar con X e Y de Xbox, equivalentes a cuadrado y triángulo con asignación estándar de PlayStation.
- Para examinar la foto, acércate a la litera de Pau y dale la vuelta. Los documentos se pueden releer en la bolsa. La llave se aplica al interactuar con el registrador.
- Los pasillos del recuerdo se abren al completar el objetivo de cada sala. Tras la cavidad, da media vuelta. La ruta sigue los raíles.

La banda sonora es un bucle instrumental original de 42 segundos. El segundo archivo añade respiración y golpes en momentos del recuerdo. Se activan al interactuar con el juego. Pausa permite silenciarlos. Mantén ambos MP3 junto a index.html al copiar el juego.

Las pruebas shift.cjs y audio-test.cjs comprueban respectivamente los encuadres del recuerdo en Chromium y el avance de los reproductores y su silencio. Requieren las dependencias de desarrollo indicadas arriba. No equivalen a una audición en altavoces reales.
