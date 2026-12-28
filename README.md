# THE LAST SIGNAL — 404 · RC 1.0

## RC 1.0 · Compatibilidad

La exploración se pausa al desconectar el mando o abandonar la ventana. Al volver, pulsa **Seguir**. Si WebGL pierde la conexión, usa **Reintentar** y luego **Continuar** para recuperar el guardado local. Si el navegador bloquea el mando o la síntesis de sonido, puedes seguir con teclado o pantalla táctil.

La vista 3D tras menús sin plano cinematográfico se actualiza como máximo unas 15 veces por segundo. El mando se consulta en cada ciclo. Ejecuta `node rc.cjs` tras compilar para simular los fallos y medir las actualizaciones en pausa.

## Prueba de campaña

En un mecanismo sin solución, pulsa **Pista → Recuperar ruta**. Solo se deshacen los movimientos necesarios para volver a la última posición con salida. Al volver al expediente, el botón resaltado corresponde al paso pendiente.

Para medir una primera partida, elige Nueva partida y juega la campaña completa. Pausa si te ausentas. Al terminar elige **Después del turno → Tiempos → Ver desglose → Descargar TXT**. También puedes consultarlo desde Pausa. El archivo se guarda localmente y no se envía al servidor. Separa exploración, escenas y consultas, lectura de expedientes, cronologías y mecanismos. Los datos anteriores sin clasificar se muestran aparte. Las repeticiones reinician estas métricas.

Antes de GOLD hay que contrastar primeras partidas completas con el objetivo de 90 minutos y revisar los capítulos con más pistas o abandonos. No se han certificado mandos ni móviles físicos.

## Toma diecisiete

En la campaña completa, tras el patio, sigue los tres pasos del objetivo 36. La flecha te llevará de Clínica a Radio y de vuelta al cuadro antes de la llamada. Cada paso guarda tu avance. Para volver a jugarlo elige Capítulos → 09 La llamada. Las partidas anteriores que ya estaban en Control continúan en la llamada. La versión breve conserva su recorrido.

## Personajes y primeros planos

Júlia, Miquel, Ferran y Teresa tienen gestos propios. En Enfermería se ve la llave antes de recogerla. La cámara fija sigue disponible en Opciones. Los accesorios rígidos se agrupan por hueso y los elementos móviles del rostro se animan por separado.

## El patio de la lluvia

En la campaña completa, sube desde la planta 0 o elige **Capítulos → El patio de la lluvia**. Lee el plano y elige una caseta. La flecha bordea el depósito y te lleva a la segunda caseta después de inspeccionar la primera. Contrasta los registros con Júlia y escucha el repetidor. Si te atascas puedes pedir pistas o usar la conexión automática. La decisión sobre el agua cambia el patio y el informe final.

Las partidas que ya llegaron a la llamada siguen allí. Puedes visitar el patio desde Capítulos sin perder la partida principal. Una repetición nueva sustituye la repetición anterior.

## Duración y rendimiento

Abre **Pausa → Tiempos** o **Después del turno → Tiempos** para ver el tiempo por capítulo y los mecanismos saltados. Cada repetición nueva empieza a contar desde cero y mantiene las decisiones del punto de entrada. El tiempo de guardados anteriores se conserva sin atribuirlo a capítulos desconocidos. Las cifras incluyen lectura y espera en primer plano, excluyen prólogo y pausa y son aproximadas.

Los 90–120 minutos siguen siendo un objetivo pendiente de pruebas con jugadores. Los 44 textos de los expedientes suman 3.122 palabras al contar secuencias de letras o números. A 180 palabras por minuto serían unos 17 minutos solo para esos textos. No se puede deducir de ahí el tiempo de la partida completa.

Para medir las órdenes de dibujo de siete escenas en Chromium usa `node perfil.cjs` después de compilar. El informe de referencia de la 2.1 está en QA.txt. Esta prueba no mide FPS ni sustituye las pruebas físicas.

## Menú y capítulos

**Nueva partida** abre un prólogo de tres planos. Avanza a tu ritmo o pulsa **Saltar introducción**. Puedes volver al menú antes de empezar. Al iniciar el turno o elegir la versión breve se sustituye el guardado principal y se conserva la copia rotativa.

**Continuar** recupera la partida principal. **Capítulos** permite empezar desde cualquiera de los nueve puntos de la historia y seguir jugando. Al llegar a uno de esos puntos en la campaña completa, se guarda una copia de las decisiones que llevabas. Si no has llegado desde la Alpha 1.8, el selector ofrece un inicio predefinido y lo indica antes de entrar.

La repetición usa una única ranura separada. Puedes retomarla desde **Capítulos → Retomar repetición**. Empezar otra la reemplaza. La flecha circular junto al objetivo identifica una repetición. Todos los datos se guardan en este navegador.

## La última operadora

En la campaña completa, el montacargas de Drenaje se detiene en la planta 0. Lee la placa de la izquierda y sigue el cable rojo hasta Teresa. La Bolsa conserva sus instrucciones. En la centralita puedes pedir una pista o usar **Conectar automáticamente**. El juego guarda cada enlace correcto y te deja decidir qué hacer con la llamada.

Las partidas que ya están en la última llamada conservan su posición. Para visitar la planta sin cambiar de partida, elige Capítulos → La última operadora.

## El minuto prestado

En la campaña completa aparecen tres escenas al recoger la llave de Júlia, al terminar la conversación con Miquel en Bombas y al asignar el asiento con Ferran. Las respuestas se conservan en el guardado y tienen consecuencias en **Después del turno**. Puedes elegir **Seguir sin responder** para continuar. La versión breve evita estos diálogos adicionales.

Las partidas antiguas mantienen su posición. Si ya pasaste un encuentro tendrás que volver a jugarlo desde un punto anterior para ver su escena nueva.

## El cierre

En Drenaje, la cámara pasa de la válvula al ciempiés mientras lees. La persecución empieza al pulsar **Abrir y correr**. Puedes avanzar sin esperar a que termine el plano. Al llegar al cierre, pulsa Usar frente al mando rojo de la derecha.

Si prefieres mantener el encuadre, elige **Opciones → Cámara en escenas → Fija**. El modo fijo muestra la válvula y la reja ya cerrada sin desplazamiento de cámara.

## Galería B3

Después del apeadero, abre la válvula roja de Drenaje. Si eliges **Abrir y correr**, mantén pulsado avanzar y sigue las marcas verdes hasta que se ilumine Usar. Pulsa E, A o Usar para activar el cierre. La marcha normal es suficiente. La pausa detiene la persecución.

Puedes elegir **Cruzar sin persecución** desde la válvula o después de una captura. Llegarás al montacargas con tus decisiones intactas. La versión breve omite esta zona.

Los ruidos de la galería usan audio espacial HRTF. Con auriculares puedes distinguir por dónde se acerca la criatura. Las pistas visuales permiten jugar en silencio.

## El impermeable

El niño aparece en el borde de la pantalla en determinadas visitas a Clínica, Archivo y el apeadero. La versión breve omite el apeadero. Mirar hacia él o seguir de largo cambia la anotación que deja Pau y aparecen objetos en el lugar de la visita.

Cuando veas un punto ámbar en Bolsa, abre **Recuerdos de Pau**. Puedes creer la anotación, dudar de ella o dejarla para después. Las dudas acortan las visitas posteriores. Tus respuestas quedan en el guardado y modifican el informe final de la campaña completa. La flecha siempre indica el objetivo de la historia.

## Segunda visita

En Clínica, Archivo y Control, fíjate en lo que cambia al volver. Las anomalías son ambientales y puedes seguir la flecha sin intervenir. Si prefieres reducir el movimiento, el modo de cámara fija también deja los papeles en la mesa.

Los primeros planos de Júlia, Miquel y Ferran incorporan gestos de mirada, cejas y parpadeo. Los diálogos se leen en pantalla.

## Andén 2

En la campaña completa, abre el ascensor al volver a Bombas tras la decisión del Pozo. Sigue la flecha hasta la máquina roja, busca a Ferran y cruza el arco de salida. Tu elección queda guardada y vuelve en el informe final. La versión breve conserva los 19 objetivos originales. Las partidas que ya están en la última llamada pueden terminar sin volver atrás.

## El tren de las seis

En la campaña completa hay tres expedientes nuevos en Archivo, Laboratorio y la segunda visita a Bombas. Las elecciones dejan pistas en el siguiente expediente. Si ya pasaste por esos puntos, puedes seguir tu partida o empezar otra para ver el arco entero.

Pausa y el informe final separan el tiempo dedicado a los expedientes del resto del recorrido. El tiempo acumulado antes de esta versión aparece sin desglose. La medición es local y no descuenta la inactividad con la ventana enfocada.

[Jugar en GitHub Pages](https://ivan7800.github.io/THE-LAST-SIGNAL-404/) · [Comprobar el dispositivo](https://ivan7800.github.io/THE-LAST-SIGNAL-404/comprobar.html) · [Cambios](CHANGELOG.md)

Terror en primera persona en español. Requiere WebGL 2. Contiene luces fluctuantes y sonidos súbitos. La campaña completa apunta a 90 minutos pendientes de medir con jugadores.

## Escenas

En Opciones → Cámara en escenas puedes elegir Cine o Fija. Puedes avanzar el diálogo en cualquier momento. La llamada de las 03:17, la cinta, el ascensor y el derrumbe tienen efectos propios que se guardan para jugar sin conexión. Los diálogos se leen en pantalla.

## Si no sabes qué hacer

Gira hasta que la **flecha ámbar** apunte hacia arriba y diga **Avanza**. Camina con W, la flecha arriba, el stick izquierdo o ▲. En móvil arrastra sobre el escenario para girar. Si la flecha apunta hacia abajo, da media vuelta. Sigue las puertas que señala. La distancia indicada es aproximada.

Al llegar, pulsa **E**, el botón inferior del mando o **Usar**. G o LB/L1 destaca la flecha sin mover al personaje. En esta versión el movimiento es siempre manual.

**Ayuda** (H o RB/R1) explica dónde estás y qué hacer en ese objetivo. Si has cargado una partida, abre Ayuda para recuperar el hilo y volver al objeto del expediente. No necesitas empezar de nuevo.

En Control, ve a la pantalla verde de la izquierda. Si elegiste Nueva partida, se abrirá el expediente de Laia.

1. Lee los cuatro fragmentos. Los ya leídos llevan una marca. Pulsa Leer otro para pasar al siguiente.
2. Pulsa Ir a la cronología. Elige los títulos en orden temporal o pulsa Ordenar por mí.
3. Resuelve el mecanismo. Pista te indica un movimiento desde tu posición. También puedes pulsar Saltar y confirmar.
4. Escoge tu respuesta y pulsa Volver al turno. El diálogo te indicará el objetivo siguiente.

La opción Versión breve recorre 19 objetivos y omite los once expedientes. Empezar de nuevo reemplaza la partida actual y guarda una copia rotativa.
## Ecos de la estación

Hay seis sucesos ambientales nuevos. Algunos dependen de la dirección en la que miras y de lo que decidiste en la centralita o en el pozo. Los mensajes de ambiente en cursiva no son órdenes. La flecha y el objetivo superior siguen indicando el camino. No hay que perseguir las apariciones. Se conserva el formato de guardado de 0.7.

## Empezar

Entra en **Nueva partida** para investigar los once expedientes. **Versión breve** recorre la estación sin los expedientes adicionales. **Continuar** lee el progreso del navegador, incluido el formato de la Alpha 0.5. Si vienes del ZIP local, el navegador separa ese guardado del de GitHub Pages.

Desde **Opciones** puedes escoger Rendimiento (240 líneas, sin sombras dinámicas), Clásico (320) o Detalle (480). Cambia la sensibilidad, la zona muerta del mando y el eje vertical. Usa Pantalla completa si el navegador lo permite. Si falla el arranque, abre el diagnóstico y comprueba la disponibilidad de WebGL 2.

## Instalación y guardado

Abre la web con conexión y espera a que se descarguen los recursos. En iPhone usa Compartir → Añadir a pantalla de inicio. En Chrome o Edge usa la opción de instalación si aparece. Para obtener una actualización cierra todas las pestañas y ventanas del juego y vuelve a entrar con conexión. La caché sin red y la instalación requieren HTTPS o localhost. El archivo local permite jugar sin instalar.

El juego guarda el estado en el navegador al avanzar y al entrar en pausa. **Partida anterior** intercambia el estado actual por la copia del último cambio de objetivo o de partida. Es una copia rotativa, no una colección de ranuras. Borrar los datos del sitio puede eliminar ambas.

## Estructura técnica

| Archivo | Función |
|---|---|
| game.ts | Escenas, personajes, interacción y campaña |
| ecos.ts | Sucesos ambientales y reacciones a la historia |
| guia.ts | Trayectos, puertas y pistas de los 36 objetivos de la campaña completa |
| motor.ts | Inicialización gráfica, perfiles, controles y diagnóstico |
| guardado.ts | Lectura, validación, copia y recuperación |
| casos.ts y mesas.ts | Guion de las investigaciones y mecanismos |
| build.cjs y worker.template | Generación del juego y de la caché versionada |
| .github/workflows/qa.yml | Compilación y regresión en pull requests y main |

La publicación sirve los archivos ya compilados de la raíz. Tras modificar código o recursos ejecuta `npm run build` y conserva los cambios de game.js y sw.js en el mismo commit. El flujo de verificación detecta si esos archivos se han quedado desactualizados. GitHub Pages despliega por separado.

## Alpha 0.5 · El último abonado

Elige **Nueva partida** para la campaña ampliada o **Versión breve** para la ruta de 0.4. Las dos usan la misma ranura. Continuar con un guardado antiguo mantiene el recorrido breve. Iniciar una partida reemplaza ese guardado.

**Duración objetivo de la primera partida completa: 90 minutos.** Es una previsión de diseño. Todavía no hay una medición con jugadores. La duración real depende de la lectura, la exploración, los intentos y las ayudas utilizadas. No hay temporizadores que impidan avanzar. Los tiempos de los relojes de arena y del puente son internos a esos puzles.

### Cómo investigar

Lee los cuatro fragmentos de cada expediente en el orden que prefieras. Usa los detalles de la historia para reconstruir la cronología. El mecanismo de cada expediente se activa cuando encajan las cuatro piezas. Puedes deshacer, reiniciar, pedir una pista calculada desde tu posición o saltar el mecanismo sin perder la decisión narrativa. En el reloj, «Marcar inicio» pone el contador a cero sin afectar a la arena.

El botón Guardar y salir vuelve al escenario. Interactúa de nuevo con el mismo lugar para retomar la investigación. Tras recargar, selecciona Continuar y vuelve a interactuar. En pausa, Expedientes permite consultar los testimonios. Al acabar, abre Después del turno para leer las consecuencias. La elección del pozo y las tres respuestas finales siguen disponibles.

### Auditoría de campaña

| Capítulo | Objetivos | Expedientes | Movimientos mínimos de mecanismos |
|---|---:|---:|---:|
| El turno de noche | 7 | 3 | 25 |
| El parte de bajas | 2 | 2 | 18 |
| Nueve minutos | 6 | 3 | 31 |
| La prueba | 3 | 2 | 10 |
| El tren de las seis | 3 | 0 | 0 |
| Bajo la pasarela | 3 | 0 | 0 |
| La última operadora | 4 | 0 | 0 |
| El patio de la lluvia | 7 | 0 | 0 |
| La llamada | 1 | 1 | 15 |

Los 99 movimientos corresponden a los once mecanismos sin saltos y por el camino más corto. Excluyen los puzles de ruta y las cronologías. El último objetivo incluye tres pasos guiados. Ejecuta `node balance.cjs` para repetir el recuento.

Pausa y el final muestran tiempo de partida. Incluye la lectura con la ventana activa, excluye la pausa y las pestañas ocultas. Es un contador local aproximado, sin telemetría remota. Para calibrar la duración, registra el tiempo de llegada a cada bloque y los saltos utilizados en primeras partidas sin guía.

El contenido de los casos está en casos.ts y las reglas de los once mecanismos en mesas.ts. Para generar game.js usa el comando indicado en Desarrollo. El juego compilado incluye ambos módulos. La comprobación de la campaña completa con bash run.sh usa un solucionador y no sirve para estimar la duración humana. node resume.cjs comprueba en un navegador táctil emulado que se puede recuperar un expediente a medias.

Descomprime el ZIP y abre index.html con un navegador moderno con WebGL 2. El guardado depende del almacenamiento local del navegador y puede variar al abrir archivos locales. Nueva partida sobrescribe el único guardado.

WASD mueve, flechas izquierda y derecha giran, clic en el escenario activa el ratón, E interactúa y P pausa. En móvil se recomienda horizontal. Si no aparece la acción, retrocede un paso y mira al objeto. Tras reproducir la cinta, gira media vuelta y vuelve por la misma puerta.

## GitHub Pages
Sube el contenido de esta carpeta a la raíz del repositorio THE-LAST-SIGNAL-404. En Settings → Pages selecciona Deploy from a branch, main y / (root). El juego compilado incluye Three.js. No requiere servidor de aplicaciones ni claves.

## Desarrollo
Con Node 24 ejecuta npm ci y después npm run build.
Para reproducir el recorrido en Linux, ejecuta npm test desde la raíz con Python 3 disponible y el puerto 8091 libre. La prueba usa Chromium con tiempo simulado y omite el renderizado para comprobar la lógica. Requiere un entorno aislado para el navegador sin sandbox. No mide rendimiento.

## Alcance
Tres plantas, un recuerdo jugable, el apeadero, Drenaje y el patio, treinta y seis objetivos de exploración, cinco puzles de ruta y once investigaciones, decisiones y tres desenlaces con variantes. Los diálogos y grabaciones se leen en pantalla. El sonido es ambiental y de interacción. Cuatro personajes con esqueletos articulados y animación procedural por segmentos rígidos. Sin doblaje ni captura de movimiento. Pendientes las pruebas en dispositivos físicos y la campaña extendida.

## Alpha 0.2
El guardado de 0.1 se conserva por separado porque ha cambiado la secuencia de objetivos. Para acceder a la segunda planta, vuelve desde Clínica a Control y sigue hasta el ascensor al fondo. En la planta inferior mantén el centro del pasillo al regresar desde el pozo. Los muebles tienen colisión. Hay que acercarse y mirar hacia el objetivo para interactuar.

## Pruebas
Con las dependencias instaladas, bash run.sh sirve la carpeta superior temporalmente y ejecuta el recorrido automatizado. node devices.cjs abre el juego local en Chromium con emulación táctil y un mando virtual. Las pruebas usan fotogramas controlados. No miden FPS ni latencia física.

Para comprobar un móvil o mando real, abre comprobar.html desde el mismo sitio HTTPS. Verifica WebGL 2, gira la pantalla y apoya dos dedos en la zona de prueba. Con el mando conectado pulsa un botón y verifica ejes y botones. La asignación prevista para mandos estándar es 0 para aceptar, 9 para pausa, 12 a 15 para cruceta y ejes 0 a 3 para los sticks. Comprueba también dentro del juego el desplazamiento simultáneo con giro y la reanudación tras bloquear el teléfono. Esta página funciona sin enviar información a un servidor.

## Alpha 0.3 · Dirección de cámara y terror ambiental
Esta revisión mantiene los trece objetivos y las partidas de 0.2 en el mismo origen web. Para ver todas las secuencias empieza una partida nueva. Esto sobrescribe el progreso de ese origen. El almacenamiento de archivos locales puede variar según la ruta y el navegador.

Los planos se generan en tiempo real mientras lees. Avanza cuando quieras con el botón de diálogo. Hay movimientos de cámara, sonidos súbitos y cambios de luz. Las escenas incluyen primeros planos de personajes, el magnetófono, la cama, el geófono y dos variantes de la vuelta a Bombas. Fíjate en el tablón de Control y en el monitor de la clínica cuando regreses.

El ZIP incluye el juego compilado, el código fuente, las pruebas y QA.txt. Conserva también el manifiesto, los dos iconos PNG y sw.js para el modo instalable. Para reproducir las comprobaciones adicionales de la decisión alternativa ejecuta node branches.cjs tras instalar dependencias. Los archivos shots.cjs y phone.cjs generan imágenes de prueba en el directorio superior con puntos de control simulados. Las pruebas automatizadas emplean Chromium aislado con renderizado por software y no certifican el rendimiento en dispositivos físicos.

## Alpha 0.4 · El turno de abril
Para acceder al recuerdo, lee las actas en Archivo antes de rebobinar la cinta. Una partida de 0.3 que ya pasó ese punto puede continuar directamente al final. Para ver el recuerdo en ese caso tendrás que iniciar otra partida. Se conserva un único guardado en cada origen.

- F enciende y apaga la linterna con sombras. I abre el inventario.
- En pantalla táctil usa F y Bolsa. Juega en horizontal para ver más escenario.
- Mando estándar con X e Y de Xbox, equivalentes a cuadrado y triángulo con asignación estándar de PlayStation.
- Para examinar la foto, acércate a la litera de Pau y dale la vuelta. Los documentos se pueden releer en la bolsa. La llave se aplica al interactuar con el registrador.
- Los pasillos del recuerdo se abren al completar el objetivo de cada sala. Tras la cavidad, da media vuelta. La ruta sigue los raíles.

La banda sonora es un bucle instrumental original de 42 segundos. El segundo archivo añade respiración y golpes en momentos del recuerdo. Se activan al interactuar con el juego. Pausa permite silenciarlos. Mantén ambos MP3 junto a index.html al copiar el juego.

Las pruebas shift.cjs y audio-test.cjs comprueban respectivamente los encuadres del recuerdo en Chromium y el avance de los reproductores y su silencio. Requieren las dependencias de desarrollo indicadas arriba. No equivalen a una audición en altavoces reales.
