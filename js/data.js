// Contenido fijo de los planes (el 10K sale del artefacto «Plan 10K Logroño»).
// Lo que marques como hecho se guarda aparte.

export const RACE = { date: "2027-02-07", time: "11:30", name: "En Logroño se Corre 10K", when: "domingo 7 de febrero de 2027 (fecha provisional)", goal: "1:08:00", pace: "6:45/km" };

// Hybrid: clase fija martes y jueves a las 19:00 (se repite todas las semanas).
export const HYBRID = { from: "2026-10-06", days: [2, 4], time: "19:00", title: "Hybrid" };

// Los ejercicios de fuerza se hacen como calentamiento antes de cada rodaje suave.
export const WARMUP = "12 sentadillas, 10 zancadas por pierna, 15 elevaciones de gemelo, 30\" de plancha y 10 puentes de glúteo.";

export const ZONES = [
  { k: "easy", name: "Suave", num: "<150 ppm", txt: "8:15–9:00/km. Andar cuando pase de 150." },
  { k: "tempo", name: "Umbral", num: "160–170 ppm", txt: "6:40–6:50/km. Cómodamente duro, sin pasar de 170." },
  { k: "fast", name: "Series", num: ">170 ppm", txt: "6:15–6:30/km. Fuerte pero controlado." },
];

// [fecha del plan, tipo, título, detalle, objetivo, hecho, fecha real, cómo fue]
// La fecha del plan identifica la sesión (no cambiarla). Si se hizo otro día,
// va en «fecha real». «Cómo fue» rellena el desplegable 📝 con lo que se hizo
// (lo que escribas en el móvil tiene prioridad).
const PARIS_WEEKS = [
  { n: 1, focus: "Diagnóstico y empezar a ir suave de verdad", s: [
    ["2026-10-05", "test", "Test 3 km", "Hecho: 6:51 – 7:16 – 6:32 (2,5 km reales). FC máx. 187.", "", true, "",
      { km: "3,89", time: "28:32", hr: "168", text: "Salida rápida, bajón en el 2.º km y final apretado. Con 25 °. Estimación de 10K: 1h10–1h13." }],
    ["2026-10-07", "easy", "Rodaje 35'", "35 minutos continuos muy suaves.", "<150 ppm", true, "2026-10-09",
      { km: "3,86", time: "36:54", hr: "146", text: "Muchos tramos andando para no pasar de 150. Normal al empezar." }],
    ["2026-10-10", "easy", "Largo 7 km", "7 km suaves. Primer paso hacia los 12 km.", "<150 ppm", true, "2026-10-11",
      { km: "8,01", time: "1:18:31", hr: "152", feel: "4", text: "Primeros 45' alternando trote y paso; después trote casi seguido a 9:00–10:00/km. + 8 rectas de 30\" a 1,03 km." }]] },
  { n: 2, focus: "Velocidad corta y más volumen", s: [
    ["2026-10-12", "fast", "6 × 400 m", "Recuperación 2' trotando o andando.", "6:00/km · >170 ppm", true, "",
      { km: "4,36", time: "36:47", hr: "162", text: "Series: 6:12 · 6:02 · 6:10 · 6:18 · 6:13 · 5:58. Muy regulares, la última la más rápida." }],
    ["2026-10-14", "easy", "Rodaje 35' + rectas", "35' suaves y al final 4 × 20\" algo más rápido, con 1' andando.", "<150 ppm", true, "",
      { km: "4,87", time: "43:04", hr: "151", text: "35' casi sin parar a ~9:15/km y ~150 ppm con 26 °. Gran mejora en 5 días." }],
    ["2026-10-17", "easy", "Largo 8 km", "8 km suaves.", "<150 ppm", true, "2026-10-18",
      { km: "8,05", time: "1:13:48", hr: "154", text: "40\"/km más rápida que el domingo anterior con las mismas pulsaciones. Última media hora seguida." }]] },
  { n: 3, focus: "Primeros bloques a ritmo umbral", s: [
    ["2026-10-19", "fast", "5 × 800 m", "Recuperación 2' trotando.", "6:15/km", true, "2026-10-21",
      { km: "5,04", time: "38:52", hr: "162", text: "6:16 · 6:14 · 6:38 · 6:36 · la última parada a 370 m por cansancio y una cuesta fuerte. Para series: buscar llano." }],
    ["2026-10-21", "tempo", "3 × 8'", "Recuperación 2' trotando. Ritmo constante de principio a fin.", "6:40–6:45/km · 160–170 ppm", true, "2026-10-24",
      { km: "4,06", time: "30:00", hr: "172", text: "En La Estanca (llano). Bloques a 6:27 · 6:33 · 6:37/km. Muy regular, pero más rápido de lo previsto y en el límite de la zona 5. Calentamiento aparte: 1,14 km a 8:57, 140 ppm." }],
    ["2026-10-24", "easy", "Largo 9 km", "9 km muy suaves, aunque tengas que andar algo. Empieza con 5' andando rápido.", "<150 ppm", true, "2026-10-25",
      { km: "9,23", time: "1:25:15", hr: "149", feel: "4", text: "Por debajo de 150 al día siguiente del umbral. Primeros 40' con alguna parada; después seguido y más rápida: últimos km a 8:47–8:54. La tirada más larga desde mayo." }]] },
  { n: 4, focus: "Semana de asimilación (más ligera)", s: [
    ["2026-10-26", "easy", "Rodaje 40'", "40' suaves.", "<150 ppm", true, "2026-10-28",
      { km: "4,52", time: "40:08", hr: "149", text: "Casi sin parar (una parada hacia el minuto 9). El rodaje suave más rápido hasta ahora: 8:53/km a 149 ppm (el 9 oct, 9:34/km a 146 andando mucho)." }],
    ["2026-10-28", "fast", "4 × 1 km", "Recuperación 2'30\" trotando. En llano y controlada: ni un segundo más rápido, que el lunes hay test.", "6:25–6:30/km", true, "2026-10-30",
      { km: "4,72", time: "36:26", hr: "165", text: "Series: 6:39 · 6:41 · 6:39 · 6:28, con 22 °. 172–178 ppm al final de cada una. Las dos primeras costaron mucho y las dos últimas fueron las más fáciles. Calentamiento de 10' de trote suave aparte, sin aceleraciones; día después del hybrid." }],
    ["2026-10-31", "easy", "Largo 7 km", "7 km muy suaves, el día después de las series.", "<150 ppm", true, "2026-11-01",
      { km: "8,01", time: "1:14:10", hr: "149", text: "8 km a 9:16/km con 8 °. Primera mitad en subida (355 → 414 m) con algunas paradas; segunda mitad seguida y a 8:30–9:00/km. El pico de 180 al arrancar es del sensor con frío." }]] },
  { n: 5, focus: "Test de control y bloques más largos", s: [
    ["2026-11-02", "test", "Test 3 km", "Igual que el primero, pero regular: mismo ritmo los 3 km. Llano y sin paradas.", "A tope controlado", true, "2026-11-04",
      { km: "4,22", time: "33:41", hr: "160", text: "Test: 6:29 · 6:52 · 7:21 (≈20:42, 6:54/km). Salida rápida porque el reloj marcaba ritmo instantáneo y avisaba de «lenta»; además se notaba incubando algo. Pulso 170–178 todo el test, sin llegar a 180 (el 5 oct llegó a 187). El 3.er km, por calles del pueblo con cruces y curvas. No vale como referencia limpia." }],
    ["2026-11-04", "tempo", "2 × 12'", "Esta semana no se hace: el test ocupó su día. Lo que se salta no se recupera.", "—"],
    ["2026-11-07", "tempo", "Largo con final a ritmo carrera", "Recién salida de un resfriado: 5 km suaves + 2 km a ritmo de carrera + suave.", "<150 ppm → 6:30–6:40/km", true, "2026-11-08",
      { km: "7,33", time: "1:03:26", hr: "150", text: "5 km suaves (10:04 · 9:21 · 8:44 · 8:37 · 9:03; los km 3 y 4, los suaves más rápidos hasta ahora) + km 6 acelerando poco a poco (7:23) + km 7 a 6:30, ligeramente cuesta abajo, llegando a ~175 ppm. 6:30 hoy cuesta zona 5: el ritmo de 10K realista está en 6:40–6:50." }]] },
  { n: 6, focus: "Semana parada (sin poder correr)", s: [
    ["2026-11-09", "fast", "5 × 1 km", "Recuperación 2' trotando. En llano, con calentamiento de 1,5 km.", "6:25–6:30/km", true, "2026-11-15",
      { km: "4,47", time: "34:20", hr: "169", text: "Tras una semana sin correr. En La Estanca, con 11 °: 6:26 · 6:32 · 6:26 · 6:52 (4 series; la última costó). 172–180 ppm en las series; el pico de 197 es un fallo del sensor. Las tres primeras, mejores que el 30 oct con 22 ° (6:39 · 6:41 · 6:39). Calentamiento aparte: 1,47 km a 8:14, 147 ppm." }],
    ["2026-11-11", "easy", "Rodaje 30–40' suave", "No se hizo: semana sin poder correr.", "—", false, "2026-11-09"],
    ["2026-11-14", "easy", "Largo 11 km", "No se hizo: semana sin poder correr. El largo pasa al sábado 21.", "—"]] },
  { n: 7, focus: "Distancia y ritmo realista de carrera", s: [
    ["2026-11-18", "easy", "Rodaje 30' muy suave", "En lugar de las series del miércoles.", "<150 ppm", true, "",
      { km: "3,46", time: "30:05", hr: "148", text: "Muy suave, con 18 °. Primeros minutos a 7:40–8:00 cuesta abajo (375 → 355 m); después 8:30–9:30 en llano, con el pulso subiendo poco a poco de 130 a 155." }],
    ["2026-11-16", "tempo", "3 × 2 km a ritmo de carrera", "Recuperación 3' trotando. En llano (La Estanca), con calentamiento y ritmo de vuelta en el reloj. El jueves hay hybrid: si las piernas llegan cargadas, 2 × 2 km.", "6:40/km · ≤172 ppm", true, "2026-11-21",
      { km: "7,67", time: "59:57", hr: "160", text: "Series de 2 km: 13:36 (6:53 · 6:43), 13:37 (6:44 · 6:53) y 13:43 (6:52 · 6:51); unas 6:49/km de media, con 10 °. Muy regular, sin salir rápida. Pulso 160–165 en la 1.ª y 170–175 en la 3.ª (máx. 179). Calentamiento de 1 km a 9:05." }],
    ["2026-11-21", "easy", "Largo 10 km", "Todo suave: el ritmo de carrera ya se hizo el viernes. La sesión clave de la semana.", "<150 ppm", true, "2026-11-22",
      { km: "10,01", time: "1:26:32", hr: "152", text: "Km: 7:59 · 8:25 · 8:38 · 8:51 · 9:19 · 9:30 · 8:38 · 8:22 · 8:33 · 8:14, con 11 ° y algo de subida en los km 1–4 y 6–7. 8:39/km de media (máx. 166 ppm): 35\"/km más rápida que el largo del 25 oct con el mismo pulso. El km 1 salió demasiado rápido y la media se quedó 2 ppm por encima de 150. Después, 5 rectas de ~25\" a 4:20–5:00/km con recuperación andando (máx. 173 ppm): bien hechas, cortas y sin fatiga." }]] },
  { n: 8, focus: "Última semana fuerte", s: [
    ["2026-11-23", "easy", "Rodaje 30–40' suave", "Viernes, antes del largo del domingo. El lunes no se corre (semana miércoles · viernes · domingo); las series de 1 km de esta semana no se hacen.", "<150 ppm", true, "2026-11-27",
      { km: "3,47", time: "29:29", hr: "149", text: "Km: 8:55 · 8:27 · 8:13 · 8:22 (0,47), con 14 ° en La Estanca. Pulso bien controlado. No se sintió nada cómoda: dolor en el lateral de la tibia, pierna derecha, a la altura del tobillo. Pendiente de valorar antes del domingo." }],
    ["2026-11-25", "tempo", "20' a ritmo carrera", "20 minutos seguidos a ritmo de París.", "6:50/km · ≤172 ppm", true, "2026-11-24",
      { km: "2,87", time: "20:50", hr: "169", text: "Corrido en lugar del hybrid, 2 h después de comer. Calentamiento: tabata corto + 6' a 140–150 ppm. Km: 7:13 · 7:08 · 6:56 (último tramo de 0,81 km), con 8 °, por calles de Corella y una subida suave en los primeros 8'. 7:15/km de media, 169 ppm y máx. 181. Salida rápida (~6:00 el primer minuto) y pulso en 168–175 casi todo el rato: más lento y con más pulso que los 3 × 2 km del sábado (6:49). Últimos 4', más rápida (~6:30). Calentamiento: tabata corto + 6' de trote a 140–150. Corrido el martes en lugar del hybrid, unas 2 h después de comer." }],
    ["2026-11-28", "tempo", "10 km con final", "Domingo. 6 km suaves + 4 km a ritmo carrera. Último entreno largo antes de París.", "<150 → 6:50/km", true, "2026-11-29",
      { km: "10,06", time: "1:16:14", hr: "158", text: "Progresivo: 8:44 · 8:27 · 8:24 · 8:04 · 8:05 · 7:40 · 7:07 · 6:36 · 6:29 · 6:17. Últimos 3 km a 6:27/km de media con el pulso en 160–171 (máx. 171): más rápido que el ritmo objetivo y sin pasar de 172. La mejor sesión del plan. Dos días después de la molestia en la pierna derecha." }]] },
  { n: 9, focus: "Descarga: llegar fresca", s: [
    ["2026-11-30", "fast", "4 × 1 km", "Jueves (esta semana no hay hybrid). Recuperación 2'. Sensaciones, no cansancio: si la pierna derecha molesta en el calentamiento, no se hacen.", "6:45–6:50/km", true, "2026-12-03",
      { km: "5,75", time: "44:18", hr: "158", text: "Series: 6:41 · 6:44 · 6:27 · 6:25, con 2' de recuperación y 4 °. Calentamiento de 1,2 km (8:05). Las dos primeras, clavadas a ritmo de París; las dos últimas, más rápidas de lo pedido y sin esfuerzo aparente. Pierna derecha bien. Último entreno de calidad antes de París." }],
    ["2026-12-02", "easy", "Rodaje 25' + rectas", "25' suaves + 4 × 20\" ágiles.", "<150 ppm", true, "2026-12-01",
      { km: "3,64", time: "30:28", hr: "143", text: "Rodaje: 3,10 km en 25:23 a 8:12/km, 142 ppm (7:39 · 8:43 · 8:10), con 8 °. Después, 5 rectas de ~20\" a 5:20–5:40/km con recuperación andando, sin pasar de 158 ppm. Pulso más bajo que en cualquier rodaje del plan." }],
    ["2026-12-05", "easy", "Activación 15'", "15' muy suaves + 3 rectas cortas. Pierna suelta.", "<145 ppm"],
    ["2026-12-06", "race", "Saucony 10K París", "Sigue la estrategia de carrera.", "6:50/km → 1:08:00 o menos", true, "2026-12-06",
      { km: "10,14", time: "1:10:44", hr: "165", text: "¡Récord personal! Tiempo oficial: 1:10:44. Km: 7:19 · 7:07 · 7:00 · 7:09 · 7:00 · 7:03 · 7:04 · 7:04 · 6:29 · 6:28 (+0,14 km a 7:36), con 3 °. 6:59/km de media según el reloj, pulso 165 de media y máx. 178. Salida controlada, km 2–8 muy regulares en torno a 7:00 y los dos últimos, los más rápidos de la carrera: acabó fuerte y adelantando. Por encima de 1h08: el ritmo de los km 4–8 se quedó en 7:00–7:09 en lugar de 6:50." }]] },
];

export const RUN_WEEKS = [
  { n: 1, focus: "Recuperación de París", s: [
    ["2026-12-10", "easy", "Rodaje suave 35–40'", "Recuperación de París. Por pulso, andando en las cuestas. Sin mirar el ritmo.", "<150 ppm", true, "",
      { km: "3,78", time: "31:54", hr: "151", text: "En Alfaro, con 11 °. 8:26/km de media, máx. 168 ppm. Los primeros 13' en bajada (de 325 a 289 m) y después casi llano. El pulso pasó de 150 en la segunda mitad y la cadencia bajó de 158–162 a unos 150: algo rápido para un día de recuperación." }],
    ["2026-12-12", "easy", "Rodaje suave 30'", "Último día de recuperación. Pierna suelta.", "<150 ppm", true, "2026-12-13",
      { km: "4,92", time: "37:11", hr: "165", text: "Libre y durmiendo poco, con 8 °. Km: 7:44 · 9:07 · 7:24 · 6:31 · 7:00 (0,92). Primeros 19' a trozos y sin pasar de 165; últimos 18' seguidos a 6:20–7:00 con el pulso en 175–181. Más un entreno de ritmo que de recuperación." }]] },
  { n: 2, focus: "Volver al ritmo", s: [
    ["2026-12-14", "easy", "Rodaje 35' + rectas", "35' suaves + 4 rectas de 20\".", "<150 ppm", true, "2026-12-16",
      { km: "3,47", time: "31:28", hr: "154", text: "35' suaves, pero el reloj se apagó un rato y solo grabó 3,04 km en 26:37 (8:36 · 8:41 · 8:58). Pulso de 155–158 casi plano y 160–170 al arrancar: parece el sensor enganchando la cadencia con el frío, no esfuerzo real. Después, 4 rectas de ~20\" a 4:35–5:00/km (máx. 163 ppm), bien recuperadas." }],
    ["2026-12-16", "fast", "5 × 1 km", "Viernes (esta semana, X · V · D). Recuperación 2' trotando. En llano.", "6:30/km", true, "2026-12-18",
      { km: "4,51", time: "35:05", hr: "166", text: "4 series en lugar de 5: 6:37 · 6:49 · 6:46 · 6:41, con 2' de recuperación. Pulso en 170–178 en las series (el pico de 196 al empezar la 4.ª es del sensor). 10–15\" más lento que el objetivo, con alguna subida suave. Sin calentamiento grabado." }],
    ["2026-12-19", "easy", "Largo 8 km", "No se hizo: imposible correr entre el 19 y el 23.", "—", false, "2026-12-20"]] },
  { n: 3, focus: "Umbral y volumen", s: [
    ["2026-12-21", "easy", "Rodaje 40'", "40' suaves.", "<150 ppm", true, "2026-12-24",
      { km: "4,91", time: "41:37", hr: "153", text: "En Cubelles, junto al mar y en llano, con 8 °. 8:28/km de media, muy regular. Pulso en 145–160; el pico de 176 en los 2 primeros minutos, a ritmo lento, parece el sensor en frío. Al final, 2 rectas (punta de ~4:50/km)." }],
    ["2026-12-23", "tempo", "3 × 8' a umbral", "Recuperación 2' trotando.", "6:40–6:50/km · 160–170 ppm", true, "2026-12-25",
      { km: "5,07", time: "40:00", hr: "160", text: "En Cubelles, junto al mar, con 14 °. Calentamiento de 1,08 km a ~9:15. Bloques de 8': 1,19 km a ~6:42 · 1,20 km a ~6:38 · 1,18 km a ~6:46, con 2' trotando entre ellos. Muy regular y dentro del ritmo objetivo. Pulso en 160–172 en los dos primeros y subiendo hasta 178–180 al final del tercero." }],
    ["2026-12-26", "easy", "Largo 9 km", "Domingo (el sábado, descanso tras el umbral). Suave, sin mirar el ritmo.", "<150 ppm", true, "2026-12-28",
      { km: "8,03", time: "1:06:58", hr: "151", text: "Hecho el lunes en Cubelles, junto al mar, con 11 °: 8 km en lugar de 9. Km: 8:28 · 8:13 · 8:12 · 8:05 · 8:19 · 8:29 · 8:26 · 8:28 (8:20/km de media), muy regular. Comparado con el largo del 25 oct (9:14/km, 149 ppm) y el del 22 nov (8:39/km, 152 ppm): casi un minuto por km más rápida con el mismo pulso." }]] },
  { n: 4, focus: "Navidad: velocidad y despedir el año", s: [
    ["2026-12-28", "fast", "6 × 800 m", "Miércoles (el largo fue el lunes y el martes es descanso). Recuperación 2' trotando. En llano y con calentamiento. La primera a 6:30; si vas cómoda, el resto a 6:25. Que la sexta salga igual que la primera.", "6:25–6:30/km", true, "2027-01-02",
      { km: "6,75", time: "52:07", hr: "153", text: "Hecho el 2 de enero en Corella, con 10 ° y lluvia. Calentamiento de 1 km a 8:52. Series de 800 m: 5:28 · 5:06 · 4:57 · 5:08 · 4:56 · 5:13 (6:51 · 6:23 · 6:12 · 6:25 · 6:10 · 6:31/km), con 2' trotando. De la 2.ª a la 6.ª, 6:20/km de media: más rápido que el objetivo y las 6 completas. Pulso de 165–180 en las series (máx. 184). Mucho mejor que las 5 × 800 m del 21 oct (6:16 · 6:14 · 6:38 · 6:36 y la última parada)." }],
    ["2026-12-30", "easy", "Rodaje 30' + rectas", "No se hace: este día pasan las 6 × 800 m.", "—"],
    ["2026-12-31", "race", "San Silvestre de Corella", "Por diversión, para acabar bien el año. A ritmo tranquilo y sin apretar: va el día después de las series.", "Disfrutar"],
    ["2027-01-02", "easy", "Largo 10 km", "Domingo 3 (el sábado 2 se hicieron las series). Suave.", "<150 ppm", false, "2027-01-03"]] },
  { n: 5, focus: "Ritmo de carrera", s: [
    ["2027-01-04", "easy", "Rodaje 35'", "35' suaves.", "<150 ppm"],
    ["2027-01-06", "tempo", "3 × 2 km a ritmo de carrera", "Recuperación 3' trotando. Es día de Reyes: si no puedes, muévelo al jueves.", "6:45/km · ≤172 ppm"],
    ["2027-01-09", "tempo", "10 km con final", "7 km suaves + 3 km a ritmo de carrera.", "<150 → 6:45/km"]] },
  { n: 6, focus: "La semana más cargada", s: [
    ["2027-01-11", "fast", "6 × 1 km", "Recuperación 2' trotando. En llano.", "6:25/km"],
    ["2027-01-13", "easy", "Rodaje 40'", "40' suaves.", "<150 ppm"],
    ["2027-01-16", "easy", "Largo 11 km", "El más largo del plan. Suave.", "<150 ppm"]] },
  { n: 7, focus: "Ensayo general: 10K del Roscón", s: [
    ["2027-01-18", "easy", "Rodaje 40' + rectas", "40' suaves + 4 rectas de 20\".", "<150 ppm"],
    ["2027-01-20", "tempo", "2 × 3 km a ritmo de carrera", "Recuperación 3' trotando.", "6:45/km · ≤172 ppm"],
    ["2027-01-23", "easy", "Descanso o 20' muy suaves", "Opcional. Prepara ropa y desayuno como si fuera Logroño.", "<145 ppm"],
    ["2027-01-24", "race", "10K del Roscón (Zaragoza)", "Ensayo de Logroño: km 1–8 a 6:45, sin ir a tope; si en el km 8 vas bien, aprieta un poco. Comprueba la hora de salida en la web.", "6:45/km"]] },
  { n: 8, focus: "Afinar", s: [
    ["2027-01-25", "easy", "Rodaje 30' suave", "Recuperación del Roscón.", "<150 ppm"],
    ["2027-01-27", "fast", "5 × 1 km", "Recuperación 2' trotando.", "6:25/km"],
    ["2027-01-30", "tempo", "8 km con final", "5 km suaves + 3 km a ritmo de carrera.", "<150 → 6:45/km"]] },
  { n: 9, focus: "Descarga: llegar fresca", s: [
    ["2027-02-01", "fast", "4 × 1 km", "Recuperación 2'. Sensaciones, no cansancio.", "6:45/km"],
    ["2027-02-03", "easy", "Rodaje 25' + rectas", "25' suaves + 4 rectas de 20\". El jueves, hybrid sin piernas.", "<150 ppm"],
    ["2027-02-06", "easy", "Activación 15'", "15' muy suaves + 3 rectas cortas.", "<145 ppm"],
    ["2027-02-07", "race", "En Logroño se Corre 10K", "Fecha provisional. Sigue la estrategia de carrera.", "6:45/km → menos de 1:08:00"]] },
];

// Planes anteriores: se ven plegados al final de la pestaña.
export const RUN_ARCHIVE = [
  { id: "paris", title: "Historial: Saucony 10K París · 1:10:44 (6 dic 2026)", weeks: PARIS_WEEKS },
];

export const RUN_STRATEGY = [
  ["Km 1–2", "6:55/km. Salida en el Espolón con mucha gente: frénate, como en París."],
  ["Km 3–8", "6:45/km. Ritmo de vuelta cada km. En los tramos de tierra, ve por sensaciones y no persigas el ritmo."],
  ["Km 9–10", "Aprieta lo que te quede. En París tus dos últimos km fueron los más rápidos: repítelo."],
  ["Antes", "Salida a las 11:30 (por confirmar): desayuno ensayado sobre las 8:30–9:00. Nada nuevo ese día."],
];

export const RUN_RULES = [
  "En series y umbral: 10–15' de calentamiento suave antes y 10' de trote o andar después.",
  "Garmin con FC máxima 188 y zonas a medida: zona 2 = suave, zona 4 = umbral, zona 5 = series. Vuelta automática a 1 km.",
  "Los días suaves son suaves. Si las pulsaciones pasan de 150, anda 30–60 segundos y vuelve a trotar.",
  "Series y umbral en llano (por ejemplo, La Estanca). En cuesta, guíate por las pulsaciones, no por el ritmo.",
  "Días: lunes, miércoles y sábado. Si te saltas el lunes, esa semana corres miércoles, viernes y domingo.",
  "En Navidad, si una semana solo puedes salir dos días, prioriza la sesión de ritmo y el largo.",
  "Si te saltas una sesión, no la recuperes: sigue con la siguiente.",
  "Si tienes dolor (no cansancio) que cambia tu forma de correr, para y avisa.",
  "La fecha de Logroño es provisional hasta que la publique la organización.",
];

// Instagram: el calendario antiguo se ha borrado. El nuevo se cargará aquí.
export const IG = { account: "@lemondenais" };

// Los clientes viven solo en el móvil (no en el código, que es público).
// Se añaden desde la app con «+»; para no perderlos, haz copias de seguridad.
export const SEED_CONTACTS = [];
export const EXTRA_CONTACTS = [];

// Plan de UNIXO montado a partir de los correos con proveedores (hasta el 8 oct).
// Solo se carga si la sección UNIXO está vacía. Todo se puede editar en la app.
export const UNIXO_SEED = {
  summary: `Sudaderas con capucha personalizadas. Primera tirada pequeña para probar: 30 unidades por color.

PROVEEDORES
• Raquel Castro (Parâmetros e Sonhos, Guimarães) · raquel.ma@sapo.pt · +351 960 282 838
  Hoodie 450 GSM oversized brushed fleece garment dye, ya personalizada.
  30 uds/color: 38,5 €/ud (50 uds: 38 €/ud). Colores que recomienda: 820 charcoal y azul 435.
  Producción 4–5 semanas. Muestra: 2 semanas y cuesta el doble (+100 %).
  No incluye etiquetas ni transporte. Espera tu respuesta desde el 29 sep.
• Maragatas Confecções (Eduardo) · maragatasconfecoes@gmail.com
  Mínimo 50 uds por color y modelo. Hacen bordado y DTF. Tiene la ficha desde el 14 sep; sin presupuesto aún.
• Formas Serigrafía (Esquiroz, Navarra) · Itsasne / Marta · 948 31 66 29 · L–V de 6 a 14 h
  Para presupuestar el estampado necesitan: archivos vectorizados y a tamaño (también la capucha),
  el Pantone (o elegir en su carta de colores) y saber quién pone las prendas y quién plancha.
• Sin respuesta: HTH Têxteis, Carmafil, Blusa (Arpitex te pasó a Raquel).`,
  phases: [
    { id: "ux1", name: "1. Elegir proveedor", tasks: [
      { id: "ux1a", text: "Formas Serigrafía: mandar archivos vectorizados a tamaño (delante, espalda y capucha), Pantone, y decir quién pone las prendas y el planchado", date: "2026-10-09", done: false },
      { id: "ux1b", text: "Maragatas: pedir el presupuesto de muestra y de producción con la ficha del 14 sep", date: "2026-10-09", done: false },
      { id: "ux1c", text: "Raquel: preguntar precio de la muestra, de etiquetas y del transporte a España", date: "2026-10-12", done: false },
      { id: "ux1d", text: "Comparar opciones (precio final por sudadera, mínimo, plazo) y elegir", date: "2026-10-16", done: false },
    ] },
    { id: "ux2", name: "2. Muestra", tasks: [
      { id: "ux2a", text: "Elegir color(es) y pedir la muestra", date: "2026-10-19", done: false },
      { id: "ux2b", text: "Revisar la muestra: tejido, talla, estampado y lavado", date: "2026-11-02", done: false },
    ] },
    { id: "ux3", name: "3. Producción", tasks: [
      { id: "ux3a", text: "Decidir tallas y cantidades (30 por color) y confirmar el pedido", date: "2026-11-06", done: false },
      { id: "ux3b", text: "Etiquetas y bolsas o packaging", date: "", done: false },
      { id: "ux3c", text: "Recibir la producción (4–5 semanas)", date: "2026-12-11", done: false },
    ] },
    { id: "ux4", name: "4. Venta", tasks: [
      { id: "ux4a", text: "Calcular el coste total por sudadera y fijar el precio de venta", date: "", done: false },
      { id: "ux4b", text: "Decidir dónde vender (Instagram, conocidos, web…)", date: "", done: false },
      { id: "ux4c", text: "Fotos de producto con la muestra", date: "", done: false },
    ] },
  ],
};

// Mensajes tipo del CRM. Variables: {nombre} {empresa} {servicio} {precio}
// {enlace} {fecha} {mi_nombre}. Se editan en Clientes → Plantillas.
export const TEMPLATES_SEED = [
  { id: "primer-contacto", name: "Primer contacto (reservas en su web)", subject: "Reservas online para {empresa}",
    text: "¡Hola {empresa}! Soy Christel, creo sistemas de reservas online para centros como el vuestro.\n\nHe visto vuestra web y que las citas se piden solo por WhatsApp. Os propongo añadir un botón \"Reservar cita\" en vuestra web: la clienta elige tratamiento, día y hora, y la cita entra directa en vuestra agenda. Menos mensajes que contestar mientras trabajáis y sin cambiar vuestra web.\n\nAsí se ve un ejemplo:\nhttps://arellanoch-lang.github.io/bocetos/bienestar-demo/\n\nPago único, sin cuotas mensuales. Si os interesa, os preparo uno con vuestros servicios, sin compromiso 😊" },
  { id: "propuesta", name: "Envío de propuesta", subject: "Propuesta para {empresa}",
    text: "Hola {nombre}, ¿qué tal?\n\nTe envío la propuesta para {empresa}: {enlace}\n\nEn ella verás cómo funcionaría, qué ganaría tu negocio y el precio cerrado: {precio}, pago único.\n\nCualquier duda me dices y lo hablamos.\n\nUn saludo,\n{mi_nombre}" },
  { id: "seguimiento", name: "¿Qué te parece la propuesta?", subject: "¿Qué te ha parecido la propuesta?",
    text: "Hola {nombre}, ¿qué tal?\n\nTe escribo para saber si has podido ver la propuesta que te envié para {empresa}. ¿Qué te ha parecido?\n\nSi quieres, lo vemos juntos en 10 minutos por teléfono y te resuelvo cualquier duda.\n\nUn saludo,\n{mi_nombre}" },
  { id: "oferta", name: "Te adjunto la oferta final", subject: "Oferta final · {empresa}",
    text: "Hola {nombre}:\n\nTe adjunto la oferta final para {empresa} con el precio y las condiciones que hablamos: {precio}, pago único.\n\nSi te parece bien, respóndeme con un «adelante» y te cuento los siguientes pasos para empezar.\n\nUn saludo,\n{mi_nombre}" },
];

// Mensajes tipo añadidos después: entran una sola vez en el móvil (si los borras, no vuelven).
export const EXTRA_TEMPLATES = [
  { id: "fresha-booksy", name: "Ya usa Fresha o Booksy", subject: "Una web propia para {empresa}",
    text: "Hola {nombre}, ¿qué tal?\n\nHe visto que ya gestionas las citas con [Fresha/Booksy]. ¡Genial, no hace falta cambiarlo!\n\nLo que te propongo es una web propia para {empresa}, con tu marca, tus trabajos y tus precios, que lleve directamente a tu [Fresha/Booksy] para reservar. Así tus clientas te encuentran en Google con tu nombre, y no dentro de la plataforma junto a otros centros.\n\nSi te parece, te preparo una prueba sin compromiso para que la veas.\n\nUn saludo,\n{mi_nombre}" },
];

// Condiciones por defecto del presupuesto.
export const OFFER_CONDITIONS = "3 meses de garantía desde la publicación: cualquier error se arregla gratis y os respondo en 48 horas laborables.\nCambios nuevos (otra sección, pagos online u otro idioma) se presupuestan aparte antes de empezar.\nEl plan de mantenimiento es opcional y se puede dar de baja cuando queráis.\nPlazo: publicada en unas 2 semanas desde vuestro sí; depende de lo rápido que nos paséis el material.\nValidez del presupuesto: 30 días.";
export const OFFER_PAY = "50 % al aceptar y 50 % al publicar la web";
export const OFFER_HIGHLIGHTS = [
  { label: "Alojamiento", value: "0 €" },
  { label: "Garantía", value: "3 meses" },
  { label: "Mantenimiento, opcional", value: "29 €/mes + IVA" },
];
