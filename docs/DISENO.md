# GT Name: Documento de diseño

> Borrador vivo. Todo lo marcado con **[?]** está por decidir.

## Premisa

Caes en una dimensión oscura y sin vida: sin animales, sin plantas, sin nadie.
Lo único que queda son **ruinas de una civilización GregTech** que intentó lo mismo que tú y no lo logró.
La única salida es construir un **portal de tier UV**. Para lograrlo tendrás que carroñear lo que dejaron
y sintetizar todo, desde tu comida hasta la luz.

## Por qué estás aquí

Este universo es un **sumidero**: jala gente de otros universos. Nadie sabe por qué ni cómo salir.
El jugador despierta sin saber cómo llegó y descubre por las notas de las ruinas que todos llegaron igual.
Él solo es el más reciente.

## Inicio oficial

1. **Caída.** Pantalla en negro y silencio. El jugador aparece a gran altura y cae en primera persona
   en la oscuridad, oyendo solo el viento.
2. **Impacto.** Golpe seco al tocar el suelo, pantalla en negro, sin daño de caída.
3. **Despertar.** La ceguera se va poco a poco y el jugador queda lento unos segundos.
   Está junto a una ruina, con el **cadáver de otro ingeniero** enfrente.
4. **El cadáver** trae equipo de una tecnología que **no es GregTech** (viene de otro universo). Funciona como:
   - Primera comida: raciones.
   - Primera luz: antorchas o una lámpara rota.
   - Primeros materiales: su equipo roto se desarma en máquinas GT.
   - Primera nota: lo último que escribió, con una pista de hacia dónde explorar.

### El cadáver: un Luthier

- Es un **Luthier** de otro universo del multiverso (Resonance Tech). Llegó al sumidero igual que el jugador.
- **Su equipo** son modelos originales con la estética de Resonance Tech, hechos a mano. Sirven también
  como preproducción visual de ese mod.
  - Nombres genéricos dentro del pack (por ejemplo, "Diapasón agrietado"). Nunca nombres propios de RT.
  - Todo roto o incompleto, para no fijar cómo funcionan las cosas en RT.
  - Se recicla en máquinas GT para obtener los primeros materiales.
- **Sus registros** usan formato de máquina (`[LOG_XXXX: ...]`). Quien jugó RT reconoce la conexión con su IA;
  para el resto son registros extraños de un dispositivo.

### Cómo murió el Luthier

- Sobrevivió a la caída pero **quedó malherido**: no podía moverse ni explorar. Duró horas o pocos días.
- **Murió de las heridas, no de hambre.** Por eso sus raciones siguen ahí. Su equipo está roto por la caída.
- Desde el suelo vio los restos de la ruina y entendió que la gente cae siempre en ese lugar.
  Su última nota es para el siguiente que caiga: que use lo suyo.
- Al inicio solo se lee **su nota escrita a mano**. Su dispositivo está muerto.
- En su universo no hay forma de sobrevivir a una caída así salvo con tecnología tardía, y él no había llegado ahí.
  Lo único que podría haberle ayudado era su diapasón, y aquí **no sonó** (ver la regla de la resonancia).

### Regla: aquí no hay resonancia

- La tecnología del Luthier depende del sonido del mundo. Este universo está muerto y en silencio:
  **no tiene de qué alimentarse**. Su equipo es chatarra y solo sirve para reciclarse en GT.
- GregTech sí funciona: electricidad, química y mecánica no dependen de que el mundo esté vivo.
- Cualquier objeto con estética de ese universo que aparezca en las ruinas es decorativo o reciclable,
  **nunca una herramienta**.

### Registros corruptos (opcional, lore)

- El dispositivo del Luthier se puede **forzar con EU**. Son energías parecidas pero incompatibles,
  así que lo único que se recupera es **su memoria, corrupta**. Nunca vuelve a funcionar como herramienta.
- Cada tier de EU da una señal más estable y recupera **más fragmentos**: la corrupción baja según avanzas.
- Contenido opcional, casi solo lore. No da ventajas de progresión.
- La IA de los registros **nunca se nombra**. La corrupción ayuda a mantener el guiño vago.

Implementación **[?]**: el dispositivo como ingrediente no consumible en una receta GT gateada por tier
(por ejemplo, Scanner o una máquina propia), con un libro o ítem de registro como resultado.

### Por qué el jugador sobrevive

- El jugador es un **ingeniero GregTech** de otro universo, de al menos tier HV. Llega con
  **pechera y botas NanoMuscle** (`gtceu:nanomuscle_chestplate`, `gtceu:nanomuscle_boots`).
- **El traje absorbió la caída y se quedó sin energía.** Sobrevive por la diferencia de tecnología, no por suerte.
- Descargado no protege ni da ventajas. Es memoria de quién era el jugador.
- **Hito de progresión:** recargarlo requiere un cargador de su tier (HV). El jugador recupera su traje en la era 3.

Notas técnicas:
- Entregar las piezas **sin carga** y cancelar el daño de caída por script durante la secuencia,
  en lugar de depender de cuánta energía gasten las botas.
- **Bloquear su reciclaje** (macerator, arc furnace) y cualquier forma de desarmarlas, para que no den
  materiales de HV en la era 1. **[?]** Verificar qué recetas de reciclaje genera GTCEu para estas piezas.
- **[?]** Confirmar que una armadura eléctrica de GT sin carga no da protección.
- El cadáver como bloque con modelo propio y loot table (preferido) frente a un armor stand como placeholder.
- Ruina y cadáver se colocan **una vez por mundo**; la secuencia de caída corre **una vez por jugador**.

## Pilares

1. **La meta siempre es salir.** Cada sistema empuja hacia el portal.
2. **Nada está vivo, todo se fabrica.** Comida, materiales de mob y luz salen de procesos GT.
3. **El pasado es un recurso.** Las ruinas dan piezas, atajos y pistas.
4. **Tensión sin combate.** El enemigo es el hambre y la oscuridad, no los mobs.

## El mundo

- Técnicamente el Overworld, con terreno modificado para verse muerto. **[?]** Valorar dimensión propia si hace falta.
- **Sin mobs.** Ni hostiles ni pasivos (`doMobSpawning false`).
- **Sin vegetación viva.** Árboles muertos (troncos sin hojas) como fuente finita de madera.
- **Nether y End inaccesibles.** Sus recursos se consiguen por procesos GT.

### Ciclo de luz

| Fase | Se ve como | Notas |
|---|---|---|
| "Día" | Luz de luna, todo visible pero apagado | Ventana para explorar ruinas |
| "Noche" | Oscuridad de cueva, solo se ve con luz artificial | Momento de quedarse en la base |

Idea de implementación (hay que prototiparla):
- Un mod de oscuridad real cuya intensidad dependa de la fase lunar (tipo *True Darkness*; verificar que haya versión para Forge 1.20.1).
- Un script de KubeJS que mantenga el tiempo siempre de noche y alterne entre **luna llena** ("día") y **luna nueva** ("noche").

## Supervivencia

- **Hambre activa.** La cadena de Food Option es el reto principal de supervivencia.
- **Primera comida:** raciones del cadáver del inicio y de las ruinas, y una receta primitiva de comida mala pero suficiente hasta tener Food Option.
- **Luz:** antorchas al inicio y lámparas GT después. Iluminar la base es progreso visible.

## Ruinas y carroñeo

Las ruinas son los restos de los que intentaron escapar antes. Funcionan como:

- **Fuente de recursos temprana:** madera vieja, chatarra, máquinas rotas, componentes GT dañados.
- **Atajos limitados:** piezas de tier más alto que el tuyo, en cantidad escasa, para desbloquear algo antes de tiempo.
- **Narrativa:** notas o registros de los ingenieros anteriores. Cuentan qué intentaron y por qué fallaron, y sirven de pistas.

Ideas de mecánica **[?]**:
- Ítems de **chatarra / piezas dañadas** que se reciclan en máquinas GT (macerator, arc furnace) para obtener materiales.
- Ruinas por **zonas o profundidad**: más lejos o más abajo, mejor botín y tier más alto.
- Máquinas GT rotas en el mundo que se pueden **reparar** con una receta.

## Progresión: 5 eras

Cada era termina con una **estructura grande** (multibloque propio) que abre la siguiente.

| Era | Tiers GT | Enfoque | Puerta de salida **[?]** |
|---|---|---|---|
| 1. Despertar | Steam / ULV | Carroñear ruinas, primera comida, máquinas de vapor | Reactivar un generador de las ruinas → electricidad |
| 2. Electricidad | LV → MV | Primeras máquinas eléctricas, cadena de Food Option | Primera síntesis de vida (semillas) |
| 3. Industria | HV → EV | Química, multibloques, AE2 | Estructura que desbloquea AE2 |
| 4. Avanzada | IV → LuV | Assembly Line, materiales exóticos | **[?]** |
| 5. Escape | ZPM → UV | Construir el portal | **El Portal**: multibloque gigante + objeto final |

Idea opcional: **devolver la vida al mundo** como progresión secundaria (semillas → cultivos → quizá animales).

## Final

- El portal es un multibloque gigante de tier UV que necesita un **objeto final** para activarse.
- Al activarlo **[?]**: créditos, regreso a un Overworld normal como postgame, o las dos cosas.

## Multiverso

GT Name es un universo propio dentro de un multiverso compartido con otros proyectos (Resonance Tech).
**Nunca se nombra** a otros proyectos dentro del pack: la conexión solo existe en guiños.

- **Tema común:** civilizaciones que no supieron cuándo parar. El jugador es el siguiente en repetir la historia.
- **Lectura posible del mundo:** un universo donde una inteligencia concluyó que la vida era el problema, y lo ejecutó.
  Se insinúa, nunca se confirma.
- **Guiños** (solo ambiente; para quien no los reconoce, son parte de las ruinas):
  - Bloques o notas quemadas con texto ilegible.
  - Fragmentos de registro con formato de máquina (`[LOG_XXXX: ...]`) en algunas notas.
  - Objetos extraños en el botín de las ruinas que no encajan con GregTech (por ejemplo, un diapasón roto).
- **Regla:** los guiños no fijan historia de otros proyectos. Deben ser vagos para no cerrar decisiones que aún no están tomadas.
- **El portal UV** sale al multiverso. Qué hay al otro lado queda abierto.

## Notas técnicas

- **Ítems de mob sin mobs.** Necesitan receta alternativa: hilo, cuero, hueso, pólvora, slime, perla de ender, blaze rod,
  ender eye, etc. Prioridad: **cuero** (Sophisticated Backpacks) y **perla de ender** (AE2).
- **Vetas de GT.** Se configuran por dimensión. Si nos quedamos en el Overworld se pueden ajustar con KubeJS sin problema.
- **Multibloques propios.** La definición de la máquina va en `startup_scripts` y sus recetas en `server_scripts`.
- **Estructuras de ruinas.** Se pueden añadir con datapack (`kubejs/data/`): archivos `.nbt` + `structure` / `structure_set`.
- **GT Terminals** puede autoconstruir multibloques. **[?]** Bloquear su receta hasta cierta era.

## Pendiente de decidir

- [ ] ¿Qué hacemos con `remove.js`, que hoy borra **todas** las recetas de gtceu?
- [ ] Nombres de las eras y de las estructuras de cada puerta.
- [ ] Qué abre exactamente cada puerta.
- [ ] Mods extra necesarios: oscuridad, quests, estructuras.
- [ ] Limpieza de packwiz: jars sueltos → metafiles (necesario para publicar).
