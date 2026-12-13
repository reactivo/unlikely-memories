// Spanish pack: same keys as en.js (interface labels, standard replies). Markup: `Orden` → <ORDEN>; {etiqueta|id} → clickable object.

// Las respuestas normales concuerdan con la cosa de la que hablan. `w` es su `words` ({ g: "m" | "f", pl }), que el motor
// da a cada línea normal dicha sobre el objeto de la acción (`who`); sin género conocido, masculino.
const ending = (w) => (w?.g === "f" ? "a" : "o") + (w?.pl ? "s" : "");                          // cogid-o / -a / -os / -as
const it = (w) => (w?.pl ? (w?.g === "f" ? "las" : "los") : w?.g === "f" ? "la" : "lo");     // lo / la / los / las
const num = (w, one, many) => (w?.pl ? many : one);                                            // "se abre" / "se abren"
const article = (w) => (w?.pl ? (w?.g === "f" ? "las" : "los") : w?.g === "f" ? "la" : "el");    // la / el / las / los, en una frase
// El artículo y el nombre de una cosa en una frase, por su género y número (o.words): la `the` del paquete, los ecos y cada
// respuesta normal que nombra una cosa. Un nombre propio (`words.proper`) va sin artículo y con su mayúscula.
// Salvo el que empieza por un tratamiento: «la señora Hale», «el doctor Mabbott» (el tratamiento, en minúscula tras el artículo).
// Se deduce del nombre, sin propiedad nueva; el género es el de la cosa (`words.g`) o, si no lo dice, el del tratamiento. Don, doña,
// sor y fray no llevan artículo nunca («don Quijote», «sor Juana»), ni lo que no es tratamiento español («Madame Corre»).
const TITLES = { senor: "m", senora: "f", senorita: "f", sr: "m", sra: "f", srta: "f", doctor: "m", doctora: "f", dr: "m", dra: "f",
                 profesor: "m", profesora: "f", padre: "m", madre: "f", hermano: "m", hermana: "f", inspector: "m", inspectora: "f",
                 capitan: "m", comisario: "m", comisaria: "f", agente: "m" };
// El tratamiento con que empieza un nombre de dos palabras o más (su género), si lo hay.
const titleOf = (name) => {
  const words = String(name).trim().split(/\s+/);
  return words.length > 1 ? TITLES[words[0].toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\.$/, "")] : undefined;
};
// Un nombre que ya empieza con su propio artículo («La modista», «El doctor Mabbott», «Una tienda») no recibe otro: [el artículo, el resto]
// (el artículo en minúscula, que va dentro de una frase; la mayúscula de quien abre una frase se la pone `El`). Un nombre propio cuyo
// resto empieza en mayúscula («El Escorial», «La Haya») es así, entero, y no se toca; tampoco se contrae («de El Escorial»).
const OWN = /^(el|la|los|las|un|una|unos|unas)\s+(?=\S)/i;
const ownArticle = (name, w) => {
  const m = OWN.exec(String(name).trim());
  if (!m) return null;
  const rest = String(name).trim().slice(m[0].length);
  return w?.proper && /^\p{Lu}/u.test(rest) ? null : [m[1].toLowerCase(), rest];
};
// El nombre de una cosa tal como lo escribe una orden cuando empieza por un tratamiento («señor Cotter», «agente Pye», «doctor Mabbott»):
// entero, con el tratamiento en minúscula y sin artículo, como lo escribe `name`; null si no empieza por uno. El inglés no lo necesita
// (sus nombres con tratamiento son `proper` y la orden los escribe enteros: «Talk to Mrs Hale»). Lo usa js/names.js.
const titled = (name) => {
  const n = String(name).trim(), own = OWN.exec(n), rest = own ? n.slice(own[0].length) : n;
  return titleOf(rest) ? rest.charAt(0).toLowerCase() + rest.slice(1) : null;
};
// El artículo de un nombre en una frase, sin mayúscula, y el nombre como va con él; el artículo es "" si va sin él.
const named = (name, w) => {
  const own = ownArticle(name, w);
  if (own) return own;
  const title = w?.proper && titleOf(name);
  if (title) return [article({ ...w, g: w.g ?? title }), String(name).charAt(0).toLowerCase() + String(name).slice(1)];
  return w?.proper ? ["", name] : [article(w), name];
};
const the = (name, o) => named(name, o?.words).join(" ").trim();
const el = (name, w) => the(name, { words: w });                                                 // por su género, número y marca (`w`)
const El = (name, w) => { const [a, n] = named(name, w); return a ? a.charAt(0).toUpperCase() + a.slice(1) + " " + n : n; };   // lo mismo, al empezar una frase
// «un» / «una» / «unos» / «unas» y el nombre de una cosa («una moneda»); un nombre propio va sin artículo, y el que trae el suyo («la modista»)
// lo conserva. Un nombre que el narrador marcó como cosa pulsable («{llave|llave}») deja la marca alrededor del nombre solo: «una {llave}».
const MARK = /^\{([^|}]*)\|([^}]*)\}$/;
const un = (name, w) => {
  const m = MARK.exec(String(name)), label = m ? m[1] : String(name), wrap = (x) => (m ? `{${x}|${m[2]}}` : x);
  const own = ownArticle(label, w);
  if (own) return wrap(own.join(" "));
  if (w?.proper) { const [art, rest] = named(label, w); return (art ? art + " " : "") + wrap(rest); }
  return (w?.pl ? (w?.g === "f" ? "unas" : "unos") : w?.g === "f" ? "una" : "un") + " " + wrap(label);
};
const listOf = (items, last) => (items.length > 1 ? items.slice(0, -1).join(", ") + last + items.at(-1) : items[0] ?? "");
// Una lista con «y», que es «e» ante un nombre que suena /i/ («Lunes e Inés», pero «y hielo»); la marca de cosa pulsable no cuenta.
const yList = (items) => listOf(items, /^\{?h?[ií](?![aeoáéó])/i.test(String(items.at(-1) ?? "")) ? " e " : " y ");
const de = (name, w) => { const [a, n] = named(name, w); return a === "el" ? "del " + n : "de " + (a ? a + " " : "") + n; };   // "de" y el artículo: de el → del

// El tiempo jugado en palabras, para la nota del final: "menos de un minuto", "23 minutos", "1 hora y 5 minutos".
const playedFor = (ms) => {
  const m = Math.floor(ms / 60000), h = Math.floor(m / 60), r = m % 60;
  const unit = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  return !m ? "menos de un minuto" : !h ? unit(m, "minuto", "minutos") : unit(h, "hora", "horas") + (r ? " y " + unit(r, "minuto", "minutos") : "");
};

export default {
  titled,
  lowerNumbers: true,           // un nombre con número se escribe en minúscula en una orden («Entrar en caseta 7»), como en una frase («la caseta 7»)
  placeholder: "¿Qué quieres hacer?",   // en la línea de órdenes vacía (ui/prompt.js)
  or: " o ",
  and: " y ",
  // El final de la historia (cualquier final): no se pregunta nada. Primero una nota breve en gris, una sola vez (d = { ms:
  // tiempo jugado, rooms: salas vistas }), y luego esta línea, que recibe cualquier otra orden; `Empezar de nuevo` (o
  // reiniciar, partida nueva…) empieza otra partida del mismo mundo, desde su apertura, y dice againYes. Son las tres maneras de seguir:
  // `Deshacer` retira el último movimiento; `Salir` vuelve a la lista de juegos.
  endNote: (d) => `Has jugado ${playedFor(d.ms)}. Has visto ${d.rooms} ${d.rooms === 1 ? "sala" : "salas"}.` + (d.outcome ? " " + { good: "Has encontrado el buen final.", bad: "Un mal final: hay uno mejor.", died: "Has muerto: hay un final mejor." }[d.outcome] : ""),
  gameOver: "La historia ha terminado. `Deshacer` tu último movimiento, `Empezar de nuevo` o `Salir`.",
  againYes: "Todo se oscurece. Luego, despacio, vuelve a empezar…",
  // Las órdenes de la pista, por salas (groups: [{ at, cmds }]): una tanda hecha en otra sala que la anterior lo dice, «en la despensa,»
  // (`at`: el nombre de la sala en una frase); una pista de lo que hay aquí no lleva `at` y va como siempre.
  hintDo: (groups) => groups.some(g => g.at) ? "Prueba: " + groups.map(g => (g.at ? "en " + g.at + ", " : "") + g.cmds.join(", y luego ")).join("; ") + "." : "Prueba " + groups.flatMap(g => g.cmds).join(", y luego ") + ".",
  askAbout: (l) => `Preguntar por ${l}`,
  talkedOut: (d, w) => `Nada nuevo que preguntar a ${el(d.name, w)}${d.forNow ? " (por ahora)" : ""}.`,   // después de que respondan, cuando no queda nada por preguntar en esta visita («(por ahora)» mientras les queden temas por descubrir); «a el» lo contrae js/view.js (contracted)
  noWay: ["Por ahí no se puede ir.", "No hay paso por ahí.", "Por ahí no se va a ninguna parte."],
  hereAlready: "Está aquí mismo.",                                    // "ir a la lámpara" con la lámpara aquí y que no es una salida
  // Cuando nada da sentido a lo escrito: con la voz del mundo, nunca hablando de palabras (varias, alternadas).
  unsure: ["No sabes muy bien cómo hacer eso.", "No sale nada de ahí.", "Eso no te lleva a ninguna parte.",
           "Nada de aquí parece reaccionar a eso."],

  unsureWord: (w) => `«${w}» no te dice nada aquí.`,               // cuando el intérprete sabe qué palabra no pudo leer (js/turn.js: la palabra como se escribió)

  // Respuestas del intérprete (js/parser.js): el problema, con nombre
  didYouMean: (w) => `¿Querías decir \`${w}\`?`,                  // solo para una errata clara
  // Cosas que menciona el texto de la sala pero que no están para usarse (su `scenery`, en los textos de la sala): w = "las paredes".
  sceneryLook: [(w) => `No ves nada especial en ${w}.`, (w) => `Nada fuera de lo normal en ${w}.`,
            (w) => `Nada que destacar en ${w}.`],
  sceneryOther: [(w) => `No puedes hacer gran cosa con ${w}.`, (w) => `Mejor no tocar ${w}.`],
  noVerb: "¿Qué quieres hacer? Empieza con un verbo, como `Examinar` o `Coger`.",
  whatTo: (v) => `¿Qué quieres ${v}?`,
  notHere: (w) => `No ves «${w}» por aquí.`,
  noWait: ["Aquí no hay nada que valga la pena esperar.", "Aquí no va a venir nada.", "Podrías esperar. Aquí no saldría nada de ello."],
  // DORMIR (js/engine.js, `sleep`; ARCHITECTURE.md §5 "Sleep"): la pregunta y sus respuestas (cada una se puede pulsar, como las lee
  // el parser: words.sleep), la línea tenue de debajo, y las líneas de un sueño: los ojos cerrados, un sueño (la primera línea de una
  // pista), el despertar (d: { time "07:00", day, newDay: cambió el día, hour }: «Es la 01:20» a la una), el final (dormirse en una
  // condición que hace daño: luego una de las líneas de muerte, `hurt.dead`) y dónde no se puede.
  sleep: {
    ask: "¿Cuánto duermes?",
    choices: { nap: "Una cabezada", few: "Unas horas", morning: "Hasta el amanecer" },   // (`morning` es el id de la respuesta, como se grabó)
    or: "O di hasta cuándo: «duerme hasta las 18:00».",
    close: "Cierras los ojos.",
    dream: (s) => `En sueños, alguien te dice: «${s}»`,
    wake: (d) => `Te despiertas. ${d.hour === 1 ? "Es la" : "Son las"} ${d.time}${d.newDay ? " del día " + d.day : ""}.`,
    never: "Te duermes, y ya no despiertas.",
    notNow: "No es momento de dormir."
  },
  // La hora del mundo en palabras, para [time] en un texto: { hour, minute } → "las cinco y cuarto".
  timeWords({ hour, minute }) {
    const n = ["", "una", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce",
               "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno",
               "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"];
    const h = (x) => { const k = x % 12 || 12; return (k === 1 ? "la " : "las ") + n[k]; };
    const min = (m) => (m === 1 ? "uno" : n[m]);
    if (minute === 0) return hour === 0 ? "medianoche" : hour === 12 ? "mediodía" : h(hour) + " en punto";
    if (minute === 15) return h(hour) + " y cuarto";
    if (minute === 30) return h(hour) + " y media";
    if (minute === 45) return h(hour + 1) + " menos cuarto";
    return minute < 30 ? h(hour) + " y " + min(minute) : h(hour + 1) + " menos " + min(60 - minute);
  },
  // Las partes del día (content/time.js), cada una en la gramática de la línea de HORA: `name` la palabra, `is` tras "Es" (sin día de la
  // semana), `on` tras "Hoy es <día>,".
  // is: el principio de la línea de HORA sin día de la semana ("Está amaneciendo, las 06:05…"); on: tras el día de la semana.
  parts: { dawn: { name: "amanecer", is: "Está amaneciendo", on: "al amanecer" }, daytime: { name: "de día", is: "Es de día", on: "de día" },
           dusk: { name: "atardecer", is: "Está atardeciendo", on: "al atardecer" }, night: { name: "noche", is: "Es de noche", on: "de noche" } },
  // HORA: d = { part (un id), weekday (o null), time "16:42", hour, day }. Los días 1 a 3 en palabras, luego cifras.
  timeNow(d) {
    const day = d.day <= 3 ? `el ${["primer", "segundo", "tercer"][d.day - 1]} día` : `el día ${d.day}`, part = this.parts[d.part], las = d.hour === 1 ? "la" : "las";
    return d.weekday ? `Hoy es ${d.weekday}, ${part.on}, ${las} ${d.time}, ${day} de tu aventura.` : `${part.is}, ${las} ${d.time}, ${day} de tu aventura.`;
  },
  // Una frase por paso de salud (índice 1 a 5), común a STATUS y a los ecos (INTERFACE.md §6c). Ninguna nombra una causa.
  health: ["Has muerto", "Apenas te tienes en pie", "Te sientes fatal", "Te encuentras mal", "No estás del todo bien", "Te sientes muy bien"],
  // STATUS: d = { health: el paso, de 5 a 1 }.
  statusNow(d) { return this.health[d.health] + "."; },
  // STATUS, bajo la línea de la salud: una línea por cada estado en que estás (js/conditions.js), con su frase `status` del mundo, s.
  statusCondition: (s) => s + ".",
  // Lo que dices mientras un estado te traba la lengua (js/speech.js): cómo te sale, t.
  slurred: (t) => `Te sale así: «${t}».`,
  weekdays: { mon: "lunes", tue: "martes", wed: "miércoles", thu: "jueves", fri: "viernes", sat: "sábado", sun: "domingo" },
  onlyMentioned: () => "No hay nada más que hacer con eso.",   // nombrado en el texto, sin más que contar
  elsewhere: (n, w) => { const t = el(n, w); return `${t.charAt(0).toUpperCase() + t.slice(1)} no está aquí.`; },   // una persona nombrada, que ahora está en otro sitio
  noIt: "No sé muy bien a qué te refieres.",
  which: (list) => `¿Cuál quieres decir: ${list}?`,
  whoMean: (list) => `¿A quién te refieres: ${list}?`,
  noPerson: "No sé muy bien a quién te refieres.",
  useUp: "Usa ↑ para recuperar tu última orden.",
  nothingToFix: "No hay nada que corregir: la última orden no tenía palabras desconocidas.",
  undone: "Deshaces tu último movimiento.",
  cantUndo: "No hay nada que deshacer.",
  askUndo: "¿Deshacer tu último movimiento?",
  saved: "Partida grabada. `Cargar` te trae de vuelta aquí.",
  loaded: "De vuelta a donde grabaste.",
  noSave: "Todavía no hay ninguna partida grabada. `Grabar` guarda una.",
  askSave: "¿Grabar encima de tu partida grabada? Solo hay una por partida.",
  askLoad(d) { return `Tu partida grabada:\n\n${d.place}, Día ${d.day} a las ${d.time}. Grabada ${this.savedWhen(d.saved, d.now)}.\n\n¿Volver a ella? Lo que has hecho desde entonces se perderá.`; },
  savedWhen(t, now) {
    const hm = String(t.getHours()).padStart(2, "0") + ":" + String(t.getMinutes()).padStart(2, "0");
    const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), diff = Math.round((day(now) - day(t)) / 864e5);
    const months = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
    return diff === 0 ? "hoy a las " + hm : diff === 1 ? "ayer a las " + hm : `el ${t.getDate()} de ${months[t.getMonth()]} a las ${hm}`;
  },
  askRestart: "¿Reiniciar la partida? Volverás a empezar desde el principio. Una partida que hayas grabado se puede seguir cargando.",
  saveFailed: "No se ha podido guardar la partida aquí (el navegador está bloqueando el almacenamiento).",
  yesNo: "`Sí` / `No`",
  confirmNo: "De acuerdo.",
  // Una pregunta que se contesta con palabras (`ask`: un nombre, una contraseña): la línea gris tras ella, y la respuesta cuando ninguna regla la recoge.
  typeAnswer: "Escribe tu respuesta.",
  answerUnheard: "No contestas nada.",
  // La cosa de práctica de la AYUDA (js/practice.js): el objeto+ al que apunta su texto. Su nombre y sus palabras, lo que dice al examinarla, su
  // única acción (la orden como se ofrece y como se escribe) y la respuesta a esa acción. Una cosa del propio mundo con una de estas palabras
  // gana a esta.
  practice: { name: "Objeto", words: { nouns: ["objeto"], g: "m" }, examine: "Al examinar algo, debajo aparecen las acciones posibles. Pulsa una para llevarla a cabo.",
              action: "Acción de prueba", test: "Es solo una prueba." },
  help: "Escribe lo que quieres hacer en pocas palabras, como «abre la puerta» o «coge la lámpara». Haz clic en un {objeto|practice_thing} para examinarlo, o en una orden en mayúsculas para hacerla al momento.\n\nAcciones comunes: `Mirar`, `Examinar`, `Coger`, `Dejar`, `Abrir`, `Inventario`, `Hora`, `Estado`, `Hablar con`, `Esperar`.\n\nDirecciones: `N`, `S`, `E`, `O`, `Arriba`, `Abajo`. `Mapa` muestra por dónde has estado, y un clic en una sala te lleva hasta ella.\n\n`Dentro`, `Fuera` y `Entrar` usan una puerta o abertura de la habitación.\n\nPartida: `Deshacer`, `Grabar`, `Cargar`, `Salir` (vuelve a la lista de juegos).",
  hintCarried: (c) => `Algo que llevas quizá sepa más. Prueba \`${c}\`.`,
  hintHere: (c) => `Algo de aquí quizá sepa más. Prueba \`${c}\`.`,
  hintAway: "En algún sitio dejaste algo que quizá sepa más.",
  hintAt: (room) => `Mira en ${room}.`,
  hintNone: "Nadie escucha. Todavía no.",

  // Standard verbs (js/verbs.js), for objects without their own rule
  // (`w` es el género y número de la cosa; una lista con el de la cosa que cierra un camino, `things`, vale igual)
  locked: (_, w) => { const x = Array.isArray(w) ? w[0] : w; return `${num(x, "Está", "Están")} cerrad${ending(x)} con llave.`; }, unlocked: (_, w) => num(w, "Se abre.", "Se abren."),
  noTopic: ["No parece saber nada de eso.", "Ninguna respuesta que valga la pena.", "Se encoge de hombros."],
  // Estar dentro o encima de algo (js/verbs.js). Sin artículo, para no equivocar el género.
  gotIn: () => "Te metes dentro.", gotOn: () => "Te subes encima.",
  gotOut: () => "Sales.", gotOff: () => "Te bajas.", outFirst: () => "Primero sales.", offFirst: () => "Primero te bajas.",
  // Coger lo que ocupas (estás dentro o encima): primero hay que salir.
  getOutToTake: () => "Primero tienes que salir.", getOffToTake: () => "Primero tienes que bajarte.",
  alreadyIn: () => "Ya estás ahí.", notIn: () => "No estás dentro de eso.",
  youAreIn: (n) => `Estás dentro: ${n}.`, youAreOn: (n) => `Estás encima: ${n}.`,
  waysOut: function (dirs) {
    const ways = (dirs || []).map(d => "`" + this.dirs[d] + "`");
    if (!ways.length) return "No hay por dónde salir.";
    return "Puedes ir: " + (ways.length > 1 ? ways.slice(0, -1).join(", ") + this.or + ways.at(-1) : ways[0]) + ".";
  },
  // Ecos (INTERFACE.md §6c): una línea corta bajo el texto tras un cambio en tu salud, para el paso al que
  // llegas (salud 5–0), del color de su clase y con las cinco barras delante. Los elige js/narrator.js.
  // hurt: la frase propia de un paso al herirte; null, la de `health`.
  echo: {
    healed: [null, "Te sientes un poco mejor", "Te sientes mejor", "Te sientes mucho mejor", "Te sientes bien", "Te sientes muy bien"],
    hurt: [null, null, null, null, "Te has hecho daño", null],
    // gained, lost: una cosa que ahora tienes, o que ya no tienes (los ecos propios del motor, la mueva lo que la mueva), sin
    // punto: n = su nombre como en una lista ("llave de la azotea"), w = su género y número.
    gained: (n, w) => "Obtienes " + el(n, w),
    lost: (n, w) => "Ya no tienes " + el(n, w)
  },
  // Perder lo último de tu salud (js/engine.js, `hurt`): primero las palabras de lo que te ha herido (s), si las tiene.
  hurt: {
    // El final: una de estas, al azar.
    dead: [
      (s) => (s ? s + " " : "") + "Este es el final, piensas un instante, antes de desvanecerte para siempre.",
      (s) => (s ? s + " " : "") + "El mundo se queda en silencio, un sonido cada vez, hasta que no queda nada que oír.",
      (s) => (s ? s + " " : "") + "Te tumbas, aunque no recuerdas haberlo decidido. Todo se aleja mucho, y luego ya no está.",
      (s) => (s ? s + " " : "") + "En algún sitio se cierra una puerta, despacio, como se cierran las de las habitaciones que nadie volverá a usar. Era la tuya.",
      (s) => (s ? s + " " : "") + "Tenías pensado hacer tantas cosas. El pensamiento se queda un momento más que tú."
    ]
  },
  cantTake: "No se puede coger.", nothingSpecial: "No ves nada especial.",
  notCarried: "No llevas eso.",
  // Sacar algo de lo que llevas (no ganas nada, así que lo dice): n = [la cosa, de qué la sacas]. Coger lo que tiene una persona:
  // n = [la persona, la cosa]. Hablar con una persona que tiene temas pero ninguna línea para eso: n = [la persona].
  tookOut: (n, w) => `Sacas ${el(n[0], w[0])} ${de(n[1], w[1])}.`,
  wontGive: (n, w) => `${El(n[0], w[0])} no ${it(w[1])} ${w[0]?.pl ? "sueltan" : "suelta"}.`,
  talkReady: (n, w) => `${El(n[0], w[0])} ${num(w[0], "espera", "esperan")} tu pregunta.`,
  // USAR y sus palabras solas (js/view.js, useLine): d = { name: la cosa, list: las órdenes que ofrece, como una frase }; w = su género.
  useHow: (d, w) => `¿Usar ${el(d.name, w)} cómo? ${d.list}.`,
  // Las órdenes de dos cosas que ofrece USAR solo, como las escribiría un jugador (nombres, sin artículos).
  useWith: { unlock: (door, key) => `Abrir ${door} con ${key}`, put: (thing, into) => `Meter ${thing} en ${into}`, give: (thing, who) => `Dar ${thing} a ${who}` },
  // Las órdenes que el motor redacta para los pasos de un puzle fuera de `basic` y `useWith` (el último nivel de las pistas y los finales del
  // comprobador: js/view.js, commandFor), como las escribe quien juega: preguntar a alguien por un tema o pedirle una cosa, esperar algo, sacar una
  // cosa de otra, enseñarla o tirarla, y cualquier otro verbo con una segunda cosa (`other`: la orden del verbo, y luego la segunda cosa).
  steps: {
    askAbout: (who, topic) => `Preguntar a ${who} por ${topic}`, askFor: (who, x) => `Pedir ${x} a ${who}`, waitFor: (x) => `Esperar a ${x}`,
    take: (x, from) => `Sacar ${x} de ${from}`, show: (x, who) => `Enseñar ${x} a ${who}`, throw: (x, at) => `Tirar ${x} a ${at}`,
    other: (said, y) => `${said} con ${y}`
  },
  // Las órdenes que el motor escribe él mismo para una cosa (js/narrator.js, las pistas de la apertura), como las escribiría un jugador:
  // x = el nombre de la cosa como lo escribe una orden (js/names.js: su nombre entero si tiene más de una palabra, con el artículo que traiga,
  // «la modista»; si no, su sustantivo, tal como lo deletrea su nombre: «Salir de cabina»). «a el» y «de el» se contraen al escribir la orden
  // (`grammar.contractions`, js/view.js: «Salir del coche»). Cada una se lee de vuelta como el verbo que nombra (tests/words.test.js).
  basic: {
    take: (x) => `Coger ${x}`, talk: (x) => `Hablar con ${x}`, listen: (x) => `Escuchar ${x}`, read: (x) => `Leer ${x}`,
    open: (x) => `Abrir ${x}`, close: (x) => `Cerrar ${x}`,
    enterIn: (x) => `Entrar en ${x}`, enterOn: (x) => `Sentarse en ${x}`, exitIn: (x) => `Salir de ${x}`, exitOn: (x) => `Bajarse de ${x}`,
    climbUp: (x) => `Subir ${x}`, climbDown: (x) => `Bajar ${x}`, goThrough: (x) => `Cruzar ${x}`,
    order: (x) => `Pedir ${x}`, buy: (x) => `Comprar ${x}`,
    examine: (x) => `Examinar ${x}`
  },
  // Meter una cosa en otra (js/verbs.js): n = [la cosa, dónde va], nombres en una frase; w = su género, número y marca.
  putIn: [(n, w) => `Metes ${el(n[0], w[0])} en ${el(n[1], w[1])}.`, (n, w) => `Pones ${el(n[0], w[0])} en ${el(n[1], w[1])}.`,
          (n, w) => `Dejas ${el(n[0], w[0])} en ${el(n[1], w[1])}.`],
  // Coger una cosa de donde no está: n = [la cosa, el sitio].
  notInside: [(n, w) => `${El(n[0], w[0])} no ${num(w[0], "está", "están")} en ${el(n[1], w[1])}.`,
              (n, w) => `Miras en ${el(n[1], w[1])}, pero ${el(n[0], w[0])} no ${num(w[0], "está", "están")} ahí.`,
              (n, w) => `No hay nada que coger de ${el(n[1], w[1])}: ${el(n[0], w[0])} no ${num(w[0], "está", "están")} ahí.`],
  closed: [(n, w) => `${El(n[0], w[0])} ${num(w[0], "está", "están")} cerrad${ending(w[0])}.`,
           (n, w) => `${El(n[0], w[0])} ${num(w[0], "está", "están")} cerrad${ending(w[0])}: primero hay que abrir${it(w[0])}.`,
           (n, w) => `Tendrías que abrir ${el(n[0], w[0])} primero.`],
  // Abrir y cerrar un recipiente (js/verbs.js): n = [la cosa], w = [su género, número y marca].
  opened: (n, w) => `Abres ${el(n[0], w[0])}.`, closedIt: (n, w) => `Cierras ${el(n[0], w[0])}.`,
  // Comer o beber algo consumible que no tiene una frase propia para ello (js/verbs.js, std_eat_it).
  ate: (n, w) => `Te comes ${el(n[0], w[0])}.`, drank: (n, w) => `Te bebes ${el(n[0], w[0])}.`,
  // Algo que viene de alguien o de algo (js/engine.js, `bring`), cuando no tiene una frase propia para ello: n = [la cosa].
  brought: (n, w) => `Te ponen delante ${el(n[0], w[0])}.`,
  // ...y lo que viene de una cosa, no de una persona (un tonel), se coge de ella: n = [la cosa, su origen].
  tookFrom: (n, w) => `Coges ${el(n[0], w[0])} ${de(n[1], w[1])}.`,
  stillHere: (n, w) => `Ya tienes ${el(n[0], w[0])} delante.`,
  haveOne: (n, w) => `Ya tienes ${el(n[0], w[0])}.`,
  noMore: () => "No queda más.",
  // Algo que un puzzle aún sin resolver sigue necesitando: comerlo o beberlo se rechaza si nada lo daría otra vez; y lo que da un puzzle no se
  // consigue de quien lo tiene antes de resolverla (js/engine.js, `consume` y `bring`): n = [la cosa].
  keepIt: (n, w) => `Mejor guárda${it(w[0])}: puede hacerte falta.`,
  notYet: () => "Eso todavía no se consigue con pedirlo.",
  // Lo que algo que viene de otro sitio, o un camino, pide que lleves (`requires`), si no lo llevas y no tiene frase `lacking`: n = [esa cosa].
  lacking: (n, w) => `Te haría falta ${el(n[0], w[0])}.`,
  // Lo que guarda un recipiente al abrirlo, cada cosa marcada (js/engine.js, `inside`): n = sus nombres, w = su género, número y marca.
  inside: (n, w) => `Dentro: ${listOf(n.map((x, i) => un(x, w[i])), " y ")}.`,
  // Un recipiente abierto que no guarda nada (js/engine.js, `emptyLine`): n = [el recipiente], w = [su género, número y marca].
  empty: (n, w) => `${num(w[0], "Está", "Están")} vací${ending(w[0])}.`,
  // El estado de un recipiente, dicho tras su propio texto al registrarlo o mirar dentro (js/engine.js, `contents`): n = [el recipiente], w = [su género, número y marca].
  isClosed: (n, w) => `${num(w[0], "Está", "Están")} cerrad${ending(w[0])}.`,
  // Lo que está al alcance sobre o dentro de otra cosa de la sala (js/narrator.js, `inReachLines`), una línea por cada cosa sobre la que o
  // dentro de la que está, cada una marcada: «Sobre el carrito de toallas: una {moneda}.», «Dentro de la caja: una {llave} y unos {remos}.»
  // (`inIt`: un recipiente, o algo en lo que se entra). n = [el nombre de lo que las tiene, luego los suyos], w = su género, número y marca.
  onIt: (n, w) => `Sobre ${el(n[0], w[0])}: ${yList(n.slice(1).map((x, i) => un(x, w[i + 1])))}.`,
  inIt: (n, w) => `Dentro ${de(n[0], w[0])}: ${yList(n.slice(1).map((x, i) => un(x, w[i + 1])))}.`,
  // Lo que se puede coger y está en una sala sin una línea `here` en vigor, cada cosa marcada (js/narrator.js, `lyingLine`), una línea tras
  // los párrafos de la sala: «Aquí hay una {moneda}.», «Aquí hay una {moneda} y unos {remos}.». Un nombre propio va en una frase suya:
  // «Aquí está {Dot}.», y tras lo demás «También está {Dot}.». n = sus nombres, w = su género, número y marca.
  lying: (n, w) => {
    const all = n.map((x, i) => [x, w[i]]), common = all.filter(([, v]) => !v?.proper), proper = all.filter(([, v]) => v?.proper);
    return [common.length ? `Aquí hay ${listOf(common.map(([x, v]) => un(x, v)), " y ")}.` : "",
            proper.length ? `${common.length ? "También" : "Aquí"} ${proper.length > 1 || proper[0][1]?.pl ? "están" : "está"} ${yList(proper.map(([x, v]) => un(x, v)))}.` : ""]
      .filter(Boolean).join(" ");
  },
  // Algo que se mueve (js/movers.js), al llegar adonde estás o al irse de donde estás, si no tiene frase `arrives` / `leaves` propia:
  // por el camino por el que viene o se va, según las salidas (`none`: ninguna salida une las dos salas, o viene de ninguna parte o sale
  // del juego). n = [su nombre, en una frase], w = [su género, número y marca].
  moving: {
    arrives: {
      n: (n, w) => `${El(n[0], w[0])} ${num(w[0], "llega", "llegan")} del norte.`, s: (n, w) => `${El(n[0], w[0])} ${num(w[0], "llega", "llegan")} del sur.`,
      e: (n, w) => `${El(n[0], w[0])} ${num(w[0], "llega", "llegan")} del este.`, w: (n, w) => `${El(n[0], w[0])} ${num(w[0], "llega", "llegan")} del oeste.`,
      u: (n, w) => `${El(n[0], w[0])} ${num(w[0], "baja", "bajan")} de arriba.`, d: (n, w) => `${El(n[0], w[0])} ${num(w[0], "sube", "suben")} de abajo.`,
      in: (n, w) => `${El(n[0], w[0])} ${num(w[0], "sale", "salen")} de dentro.`, out: (n, w) => `${El(n[0], w[0])} ${num(w[0], "entra", "entran")} de fuera.`,
      none: (n, w) => `${El(n[0], w[0])} ${num(w[0], "llega", "llegan")}.`
    },
    leaves: {
      n: (n, w) => `${El(n[0], w[0])} se ${num(w[0], "va", "van")} hacia el norte.`, s: (n, w) => `${El(n[0], w[0])} se ${num(w[0], "va", "van")} hacia el sur.`,
      e: (n, w) => `${El(n[0], w[0])} se ${num(w[0], "va", "van")} hacia el este.`, w: (n, w) => `${El(n[0], w[0])} se ${num(w[0], "va", "van")} hacia el oeste.`,
      u: (n, w) => `${El(n[0], w[0])} ${num(w[0], "sube", "suben")}.`, d: (n, w) => `${El(n[0], w[0])} ${num(w[0], "baja", "bajan")}.`,
      in: (n, w) => `${El(n[0], w[0])} ${num(w[0], "entra", "entran")}.`, out: (n, w) => `${El(n[0], w[0])} ${num(w[0], "sale", "salen")}.`,
      none: (n, w) => `${El(n[0], w[0])} se ${num(w[0], "ha", "han")} ido.`
    },
    // Siguiéndote (un lugar "player"): al entrar contigo, en lugar de su `arrives`; y al quedarse donde está cuando entras en una sala
    // a la que no te sigue (fuera de su `within`).
    follows: (n, w) => `${El(n[0], w[0])} ${num(w[0], "viene", "vienen")} contigo.`,
    stays: (n, w) => `${El(n[0], w[0])} se ${num(w[0], "queda", "quedan")} atrás.`
  },
  cantOpen: "Eso no es algo que se pueda abrir.", cantClose: "Eso no es algo que se pueda cerrar.",   // sin tapa: abierto siempre (`open: "always"`)
  alreadyOpen: (n, w) => `${El(n[0], w[0])} ya ${num(w[0], "está", "están")} abiert${ending(w[0])}.`,
  alreadyClosed: (n, w) => `${El(n[0], w[0])} ya ${num(w[0], "está", "están")} cerrad${ending(w[0])}.`,
  alreadyUnlocked: (n, w) => `${El(n[0], w[0])} ya no ${num(w[0], "está", "están")} cerrad${ending(w[0])} con llave.`,
  invEmpty: "No llevas nada.", invList: (list) => "Llevas: " + list + ".",

  // Lo que dicen las mecánicas de la apertura (js/opening.js): el mundo escribe el resto con su propia voz.
  already: (_, w) => `Ya ${it(w)} tienes, a salvo en el bolsillo.`,
  cantDrop: (_, w) => `Mejor quedárte${it(w)}. Puede que ${it(w)} necesites.`,
  // Una pista, dicha con la línea propia del mundo (`hintFrame` de la apertura): la línea y la pista entre comillas.
  framed: (frame, hint) => `${frame} «${hint.replace(/\.$/, "")}».`,
  // El artículo y un nombre, por el género y el número de la cosa (o.words): para [way] en un texto, el camino de la apertura
  // ("la puerta giratoria"), y en los ecos de lo que obtienes y pierdes ("las últimas palabras").
  the,
  // Una sala sin nombre propio: cómo la llaman la barra de título, el mapa y la pregunta de LOAD (js/narrator.js placeName, js/map.js).
  place: "ALGÚN SITIO",
  // Un idioma sin mundo todavía: una sola sala, para que la partida tenga dónde estar.
  noWorld: { place: "NINGUNA PARTE", alt: "Un dibujo en blanco.",
             text: "Todavía no hay ningún mundo que jugar en este idioma. Vuelve a la lista de juegos y elige otro idioma." },

  // Interface
  options: "Ajustes",
  sound: { title: "SONIDO", onoff: "Sonido sí/no", music: "Música", tone: "Ambiente", sounds: "Sonidos" },   // el bloque SONIDO de las opciones (ui/soundpanel.js)
  a11y: { story: "Historia", command: "Escribe una orden", send: "Enviar", heard: "ya oído" },
  graphics: { title: "GRÁFICOS", crt: "Efecto CRT", reflections: "Reflejos" },   // el bloque GRÁFICOS de las opciones (ui/graphicspanel.js)
  panel: { game: "JUEGO", restart: "Reiniciar partida", quit: "Salir" },
  // La página de inicio (ui/home.js). El nombre del juego no se traduce. Los botones salen en mayúsculas (home.css).
  home: { subtitle: "Motor de ficción interactiva artificial", newGame: "Nueva partida", resume: "Continuar", version: "Versión",
          close: "Cerrar", start: "Nueva partida", backToList: "Volver a la lista de juegos", kicker: "Unlikely Memories presenta",
          loadGame: "Jugar al juego", allGames: "Todos los juegos",   // loadGame: la tarjeta de un mundo con página propia (una portada) lleva a ella; allGames: el camino de vuelta a la lista
          language: (l) => `Idioma: ${{ en: "inglés", es: "español" }[l]}`,   // los botones del selector, arriba a la derecha
          none: "Todavía no hay juegos en español.",
          about: "Historias, imágenes y música generadas por IA.", aboutLink: "Más sobre el proyecto",   // bajo el subtítulo; el enlace va al repositorio público
          madeBy: (model, minutes) => minutes ? `${model}, generado en ${minutes} min.` : model,   // el pie del popup de un juego, a la derecha (a la izquierda, la fecha)
          loadFailed: "No se pudo cargar ese juego. Revisa tu conexión e inténtalo de nuevo." },   // se muestra sobre la lista cuando fallan los archivos de un juego
  labels: { directions: "DIRECCIONES", inv: "INVENTARIO", map: "Mapa", seeMap: "Ver mapa" },   // seeMap: el botón bajo la brújula
  // El mapa (js/map.js, ui/map.js): su hoja de estilos lo muestra en mayúsculas. `level(n)` nombra una planta que no es la baja.
  map: { title: "Mapa", close: "Cerrar el mapa", hint: "Arrastra o pellizca el mapa", ground: "Planta baja",
         level: (n) => `Planta ${n < 0 ? "−" : ""}${Math.abs(n)}`, rooms: "Salas de esta planta", here: "estás aquí" },
  dirs: { n: "Norte", s: "Sur", e: "Este", w: "Oeste", u: "Arriba", d: "Abajo", in: "Dentro", out: "Fuera" }, noExit: "sin salida",
  // Los nombres de los botones de la brújula: su tooltip, lo que dice el lector de pantalla y lo que escribe un clic (el mapa camina con dirs, arriba).
  dirTips: { n: "Norte", s: "Sur", e: "Este", w: "Oeste", u: "Subir", d: "Bajar" },

  // Respuestas normales, por acción (js/actions.js): lo que dice una acción cuando ninguna regla le da sentido.
  // Neutras, para cualquier partida; 2–3 versiones, nunca la misma dos veces seguidas.
  replies: {
    read: ["No hay nada escrito.", "No ves nada que leer."],
    search: ["No encuentras nada interesante.", "No aparece nada.", "Un registro cuidadoso no revela nada."],
    listen: ["No oyes nada especial.", "Escuchas. Nada fuera de lo normal.", "Solo los ruidos de siempre."],
    smell: ["No hueles nada especial.", "Ningún olor en particular.", "Nada que le interese a tu nariz."],
    taste: [(_, w) => `Mejor no metérte${it(w)} en la boca.`, (_, w) => `Decides no probar${it(w)}.`, "No es buena idea."],
    touch: ["Al tacto es lo que esperabas.", (_, w) => `Nada raro al tocar${it(w)}.`, "No notas nada especial."],
    put: ["Eso no cabe ahí.", (_, w) => `No tiene sentido poner${it(w)} ahí.`, (_, w) => `No puedes poner${it(w)} ahí.`],
    give: ["No parece interesarle a nadie.", (_, w) => `Nadie aquí ${it(w)} quiere.`, (_, w) => `No hay nadie a quien dárse${it(w)}.`],
    show: ["Nadie reacciona.", "A nadie parece interesarle.", (_, w) => `No hay nadie a quien enseñárse${it(w)}.`],
    // A una persona que no tiene línea propia para eso: n = [la cosa, la persona], w = su género y número.
    givePerson: [(n, w) => `${El(n[1], w[1])} no ${it(w[0])} ${num(w[1], "quiere", "quieren")}.`, (n, w) => `${El(n[1], w[1])} no ${num(w[1], "muestra", "muestran")} ningún interés.`,
                 (n, w) => `${El(n[1], w[1])} ${num(w[1], "niega", "niegan")} con la cabeza.`],
    showPerson: [(n, w) => `${El(n[1], w[1])} ${num(w[1], "mira", "miran")} y no ${num(w[1], "dice", "dicen")} nada.`, (n, w) => `${El(n[1], w[1])} no ${num(w[1], "parece", "parecen")} interesad${ending(w[1])}.`,
                 (n, w) => `${El(n[1], w[1])} no ${num(w[1], "se inmuta", "se inmutan")}.`],
    throw: ["Te lo piensas mejor.", "Lanzar eso no va a ayudar.", (_, w) => `Decides no soltar${it(w)}.`],
    wear: ["No puedes ponerte eso.", "Eso no es algo que se pueda llevar puesto."],
    remove: ["No llevas eso puesto.", "No hay nada que quitarse."],
    open: [(_, w) => num(w, "No se abre.", "No se abren."), "Eso no es algo que se pueda abrir.", (_, w) => `No hay manera de abrir${it(w)}.`],
    close: [(_, w) => num(w, "No se cierra.", "No se cierran."), "Eso no es algo que se pueda cerrar.", "No hay nada que cerrar."],
    lock: [(_, w) => `No puedes cerrar${it(w)} con llave.`, (_, w) => num(w, "No tiene cerradura.", "No tienen cerradura.")],
    unlock: [(_, w) => `No puedes abrir${it(w)} con llave.`, (_, w) => `${num(w, "No está", "No están")} cerrad${ending(w)}, o no con nada que tengas.`],
    push: ["No pasa nada.", (_, w) => num(w, "No se mueve.", "No se mueven."), (_, w) => `Empujar${it(w)} no sirve de nada.`],
    pull: ["No pasa nada.", (_, w) => num(w, "No cede.", "No ceden."), "Tirar de ello no sirve de nada."],
    turn: [(_, w) => num(w, "No gira.", "No giran."), "No pasa nada.", (_, w) => `No hay manera de girar${it(w)}.`],
    move: [(_, w) => num(w, "No se mueve.", "No se mueven."), (_, w) => num(w, "Se queda donde está.", "Se quedan donde están."), (_, w) => `No puedes mover${it(w)}.`],
    switch_on: ["No puedes encender eso.", "Ahí no hay nada que encender."],
    switch_off: ["No puedes apagar eso.", "Ahí no hay nada que apagar."],
    attack: ["La violencia no va a ayudar aquí.", "Te lo piensas mejor.", "Eso no resolvería nada."],
    knock: ["Llamas. No pasa nada.", "Un golpe sordo. Nadie contesta.", "Nadie responde."],
    use: ["Eso no parece servir para nada.", "No sale nada de ahí.", (_, w) => `Le das vueltas. No se te ocurre cómo usar${it(w)}.`],
    eat: ["Eso no se come.", (_, w) => num(w, "No es comestible.", "No son comestibles."), (_, w) => `Decides no comérte${it(w)}.`],
    drink: ["Eso no se bebe.", "Ahí no hay nada que beber."],
    order: ["Aquí no hay nada de eso que pedir.", "Aquí nadie te toma nota."],
    buy: ["Aquí no hay nada de eso a la venta.", "Aquí nadie vende eso."],
    enter: ["No puedes entrar ahí.", "No hay forma de entrar."],
    exit: ["No hay una salida clara desde aquí.", "No puedes salir por ahí."],
    climb: ["No puedes trepar por ahí.", "No hay nada a lo que subir.", "No se puede escalar."],
    jump: ["Saltas en el sitio. No pasa nada.", "Saltas. Aterrizas.", "Un saltito. Nada cambia."],
    sit: ["Prefieres seguir de pie.", "No hay dónde sentarse a gusto.", "Decides no sentarte."],
    lie: ["No es sitio para tumbarse.", "Prefieres seguir de pie."],
    stand: ["Ya estás de pie.", "Estás de pie."],
    sleep: ["No tienes sueño.", "No es momento de dormir.", "Cierras los ojos un momento. Nada cambia."],
    wake: ["Ya tienes los ojos bien abiertos.", "Aquí no duerme nadie."],
    wait: ["Pasa el tiempo.", "Esperas.", "Pasa un momento."],
    talk: ["No hay nadie con quien hablar.", "Nadie contesta.", "Silencio."],
    ask: ["No hay nadie a quien preguntar.", "Nadie contesta.", "Ninguna respuesta."],
    say: ["Hablas. Nadie contesta.", "Tus palabras se apagan.", "Nada responde."],
    shout: ["Gritas. Nada responde.", "Tu voz resuena y se apaga.", "Un grito, y luego silencio."],
    sing: ["Tarareas unos compases.", "Cantas bajito para ti.", "Unas notas, y luego silencio."],
    wave: ["Agitas la mano. Nadie te devuelve el saludo.", "Nadie ve tu gesto."],
    kiss: ["Mejor no.", "Te guardas el cariño para ti.", "No es el momento."],
    think: ["Piensas mucho. No se te ocurre nada.", "Ordenas tus ideas.", "Pensar ayuda un poco. No mucho."],
    pray: ["Rezas. No pasa nada, que tú sepas.", "Una oración en voz baja. Ninguna respuesta."]
  },

  // Las palabras del intérprete en español (PARSER.md capas 1–2). Verbos: infinitivo, imperativo (tú y usted)
  // y primera persona, que algunos jugadores escriben. Sin tildes: se quitan al leer (la ñ se queda).
  words: {
    verbs: {
      look: ["mirar", "mira", "mire", "miro", "m", "l", "mirar alrededor", "mira alrededor", "otear",
             "echar un vistazo", "echa un vistazo", "eche un vistazo", "echo un vistazo", "echar una mirada", "echa una mirada",
             "echar un ojo", "echa un ojo"],   // (más largas que «echar»: poner)
      examine: ["examinar", "examina", "examine", "examino", "x", "ex", "inspeccionar", "inspecciona", "inspeccione",
                "observar", "observa", "observe", "observo", "revisar", "revisa", "revise", "reviso", "describir", "describe", "estudiar", "estudia", "ver", "veo",
                "mirar bien", "mira bien"],
      read: ["leer", "lee", "lea", "leo", "ojear", "ojea"],
      search: ["registrar", "registra", "registre", "registro", "buscar", "busca", "busque", "busco", "rebuscar",
               "rebusca", "mirar dentro", "mira dentro", "mirar debajo", "mira debajo", "mirar detras", "mira detras",
               "mirar por", "mira por", "mirar a traves de", "mira a traves de", "explorar", "explora"],
      listen: ["escuchar", "escucha", "escuche", "escucho", "oir", "oye", "oiga", "oigo"],
      smell: ["oler", "huele", "huela", "huelo", "olfatear", "olfatea", "olisquear", "olisquea"],
      taste: ["probar", "prueba", "pruebe", "pruebo", "saborear", "saborea", "lamer", "lame", "lama", "lamo"],
      touch: ["tocar", "toca", "toque", "toco", "palpar", "palpa", "acariciar", "acaricia", "frotar", "frota",
              "rozar", "roza", "tantear", "tantea"],
      take: ["coger", "coge", "coja", "cojo", "tomar", "toma", "tome", "tomo", "agarrar", "agarra", "agarre", "agarro",
             "recoger", "recoge", "recoja", "recojo", "guardar", "guarda", "guarde", "guardo", "pillar", "pilla",
             "llevar", "lleva", "lleve", "llevo", "llevarse", "llevate", "robar", "roba", "sacar", "saca"],
      drop: ["dejar", "deja", "deje", "dejo", "soltar", "suelta", "suelte", "suelto", "tirar", "tira", "tire", "tiro",
             "abandonar", "abandona", "desechar"],
      put: ["poner", "pon", "ponga", "pongo", "meter", "mete", "meta", "meto", "colocar", "coloca", "coloque", "coloco",
            "introducir", "introduce", "dejar en", "deja en", "echar", "echa", "eche", "echo"],   // «echa el pan en la caja», «echa la foto a la lámpara»
      give: ["dar", "da", "doy", "entregar", "entrega", "entregue", "entrego", "ofrecer", "ofrece", "ofrezca",
             "ofrezco", "regalar", "regala", "pasar", "pasa"],
      show: ["mostrar", "muestra", "muestre", "muestro", "enseñar", "enseña", "enseñe", "enseño"],
      throw: ["lanzar", "lanza", "lance", "lanzo", "arrojar", "arroja", "arroje", "arrojo", "tirar a", "tira a",
              "tirar contra", "tira contra"],
      wear: ["ponerse", "ponte", "pongase", "me pongo", "vestir", "vestirse", "vistete", "calzarse",
             // probarse una prenda; «probar» y «prueba» solos siguen siendo el sabor. Con pronombre ("pruébatela", "probársela",
             // "pruébesela") se leen como verbo + pronombre: «probarse» + «la».
             "probarse", "probarme", "probarte", "pruebate", "pruebese", "me pruebo"],
      remove: ["quitarse", "quitate", "quitese", "me quito", "desvestirse", "descalzarse", "sacarse"],
      inventory: ["inventario", "inv", "i"],
      time: ["hora", "dia", "fecha", "que hora es", "que dia es", "que dia es hoy"],
      status: ["estado", "yo", "diagnostico", "diagnosticar", "como estoy"],
      open: ["abrir", "abre", "abra", "abro", "destapar", "destapa", "desenvolver"],
      close: ["cerrar", "cierra", "cierre", "cierro", "tapar"],
      lock: ["cerrar con llave", "cierra con llave", "echar la llave", "echa la llave"],
      unlock: ["abrir con llave", "abre con llave", "desbloquear", "desbloquea"],
      push: ["empujar", "empuja", "empuje", "empujo", "pulsar", "pulsa", "pulse", "pulso", "apretar", "aprieta",
             "apriete", "presionar", "presiona", "hacer sonar", "haz sonar"],   // "haz sonar la campanilla"
      pull: ["tirar de", "tira de", "tire de", "tiro de", "arrastrar", "arrastra", "arrastre", "jalar", "jala", "estirar",
             "estira"],
      turn: ["girar", "gira", "gire", "giro", "dar la vuelta", "da la vuelta", "dale la vuelta", "darle la vuelta",
             "dar cuerda", "da cuerda", "dale cuerda", "darle cuerda",   // dar cuerda: darle cuerda a un reloj
             "voltear", "voltea", "rotar", "rota",
             "torcer", "tuerce", "enroscar", "desenroscar"],
      move: ["mover", "mueve", "mueva", "muevo", "desplazar", "desplaza", "levantar", "levanta", "levante", "alzar",
             "alza"],
      switch_on: ["encender", "enciende", "encienda", "enciendo", "prender", "prende", "activar", "activa", "conectar",
                  "conecta"],
      switch_off: ["apagar", "apaga", "apague", "apago", "desactivar", "desactiva", "desconectar", "desconecta",
                   "soplar", "sopla"],
      attack: ["golpear", "golpea", "golpee", "golpeo", "atacar", "ataca", "ataque", "ataco", "pegar", "pega", "pegue",
               "pego", "romper", "rompe", "rompa", "rompo", "patear", "patea", "dar una patada", "da una patada",
               "dar un golpe", "da un golpe", "dar un puñetazo", "da un puñetazo", "destrozar", "destroza", "machacar",
               "machaca", "matar", "mata", "luchar", "lucha", "abofetear"],
      knock: ["llamar", "llama", "llame", "llamo", "aporrear", "aporrea", "golpear la puerta"],
      use: ["usar", "usa", "use", "uso", "utilizar", "utiliza", "utilice", "utilizo", "emplear", "emplea", "manejar",
            "maneja"],
      eat: ["comer", "come", "coma", "como", "tragar", "traga", "trague", "trago", "tragarse", "tragate", "comerse",
            "comete", "devorar", "devora", "masticar", "mastica", "engullir"],
      drink: ["beber", "bebe", "beba", "bebo", "beberse", "sorber", "sorbe", "tragar agua"],
      order: ["pedir", "pide", "pida", "pido", "encargar", "encarga", "ponme", "pongame", "ponnos", "sirveme", "sirvame", "quiero", "quisiera", "me pones", "me pone"],
      buy: ["comprar", "compra", "compre", "compro", "adquirir", "adquiere", "pagar", "paga", "pague", "pago"],
      go: ["ir", "ve", "vaya", "voy", "andar", "anda", "ande", "ando", "caminar", "camina", "camine", "camino", "dirigirse",
           "dirigete", "avanzar", "avanza", "correr", "corre", "gatear", "gatea", "visitar", "visita", "visite", "visito",
           "volver", "vuelve", "vuelva", "vuelvo", "regresar", "regresa", "regrese", "regreso",
           "cruzar", "cruza", "cruce", "cruzo", "atravesar", "atraviesa", "atraviese", "atravieso",
           "pasar por", "pasa por", "pase por", "paso por"],   // «cruza la puerta»: through a door (a gate, a hatch)
      enter: ["entrar", "entra", "entre", "entro", "meterse", "metete", "pasar dentro", "pasa dentro", "embarcar", "embarca",
              "embarque", "embarco", "subir a bordo", "sube a bordo", "montarse en", "montate en"],
      exit: ["salir", "sal", "salga", "salgo", "irse", "vete", "marcharse", "marchate", "bajarse", "bajate", "apearse", "apeate"],
      climb: ["trepar", "trepa", "trepe", "trepo", "escalar", "escala", "escale", "escalo", "subir a", "sube a", "montar", "monta", "montate",
              "subirse", "subete", "encaramarse"],
      jump: ["saltar", "salta", "salte", "salto", "brincar", "brinca"],
      sit: ["sentarse", "sientate", "sientese", "me siento", "sentar"],
      lie: ["tumbarse", "tumbate", "tumbese", "me tumbo", "acostarse", "acuestate", "echarse", "echate", "tenderse",
            "tiendete"],
      stand: ["levantarse", "levantate", "levantese", "me levanto", "ponerse de pie", "ponte de pie", "incorporarse"],
      sleep: ["dormir", "duerme", "duerma", "duermo", "dormirse", "duermete", "echar una siesta", "echa una siesta", "echar una cabezada",
              "echa una cabezada", "descansar", "descansa"],
      wake: ["despertar", "despierta", "despierte", "despertarse", "despiertate"],
      wait: ["esperar", "espera", "espere", "espero", "z", "aguardar", "aguarda", "quedarse", "quedate"],
      talk: ["hablar", "habla", "hable", "hablo", "hablar con", "habla con", "charlar", "charla", "conversar",
             "saludar", "saluda", "salude", "hola", "platicar", "platica", "platique", "platico"],   // (platicar: lo escribe quien lo dice así)
      ask: ["preguntar", "pregunta", "pregunte", "pregunto", "consultar", "consulta", "interrogar", "interroga"],
      say: ["decir", "di", "diga", "digo", "contestar", "contesta", "responder", "responde", "susurrar", "susurra",
            "murmurar", "murmura"],
      shout: ["gritar", "grita", "grite", "grito", "chillar", "chilla", "vociferar", "aullar", "aulla"],
      sing: ["cantar", "canta", "cante", "canto", "tararear", "tararea", "silbar", "silba"],
      wave: ["hacer señas", "haz señas", "agitar la mano", "agita la mano", "señalar", "señala", "gesticular"],
      kiss: ["besar", "besa", "bese", "beso", "abrazar", "abraza", "abrace", "abrazo"],
      think: ["pensar", "piensa", "piense", "pienso", "recordar", "recuerda", "reflexionar", "reflexiona", "meditar",
              "medita"],
      pray: ["rezar", "reza", "rece", "rezo", "orar", "ora", "bendecir"],
      help: ["ayuda", "ayudar", "ayudame"],
      hint: ["pista", "pistas"]
    },
    // Empezar la historia de nuevo: solo se entiende tras el final (js/parser.js), donde la última línea de la historia lo ofrece.
    restart: ["empezar de nuevo", "empezar otra vez", "empezar de cero", "empezar otra partida", "empieza de nuevo",
              "empieza otra vez", "empieza de cero", "comenzar de nuevo", "comenzar otra vez", "comienza de nuevo",
              "volver a empezar", "reiniciar", "reinicia", "reiniciar partida", "partida nueva", "nueva partida",
              "otra partida", "jugar de nuevo", "jugar otra vez", "juega de nuevo"],
    meta: {
      earlier: ["otra vez", "g", "repetir", "repite"],   // sin orden propia: la respuesta señala la flecha arriba (useUp)
      undo: ["deshacer", "deshaz"],
      oops: ["ups", "uy"],
      save: ["grabar", "graba", "salvar", "guardar partida"],
      load: ["cargar", "carga", "recuperar"],
      clear: ["limpiar", "limpia", "borrar", "borra", "cls"],
      map: ["mapa"],                        // el mapa de por dónde has estado (ui/map.js)
      quit: ["salir del juego", "abandonar partida", "salir"]   // vuelve a la lista de juegos. Las más largas primero. «salir» es también el camino hacia fuera: mientras dura la historia sigue siendo eso, y solo sale del juego tras el final (js/parser.js)
    },
    dirs: { n: ["n", "norte"], s: ["s", "sur"], e: ["e", "este"], w: ["o", "oeste", "w"], u: ["u", "arriba", "sube", "subir", "suba", "subo", "escaleras arriba", "sube escaleras", "subir escaleras",
                 "suba escaleras", "subo escaleras"],
            d: ["d", "abajo", "baja", "bajar", "baje", "escaleras abajo", "baja escaleras", "bajar escaleras",
                 "baje escaleras"],   // ("bajo" is "under": a preposition, not a direction)
            // Hacia dentro / hacia fuera de un lugar (un coche, una cabaña). Los verbos (entra, sal…) se leen primero como
            // verbos y significan lo mismo solos en una sala con esa salida (js/parser.js).
            in: ["dentro", "adentro", "entra", "entrar", "entre", "metete", "meterse"],
            out: ["fuera", "afuera", "sal", "salir", "salga", "bajate"] },
    // Lo que dice el texto de una sala cuando invita a entrar o salir (el verificador avisa si nada en la sala responde a
    // "dentro" / "fuera": js/check.js). Palabras enteras; `not` antes de una frase la vuelve una negativa ("no entres").
    invites: {
      in: ["entra", "entrar", "entras", "pasa dentro", "pasar dentro", "adentro", "métete", "metete", "meterte"],
      out: ["salir", "sal de", "sales de", "sal fuera", "salir fuera", "sálte"],
      not: ["no", "nunca", "jamas", "jamás", "tampoco"],
      // Lo que va justo antes de un verbo que el texto ofrece («puedes nadar», «podrías remar»): el verificador avisa si lo que se
      // ofrece es un decorado al que nada responde (js/check.js).
      can: ["puedes", "podrías", "podrias", "podrás", "podras", "debes", "deberías", "deberias", "quieres"],
      // Las palabras justo antes de una entrada o salida que hacen que la línea le diga al jugador que vaya (o un modo de ir): las de `can` y «para»
      // («un modo para entrar»); y las formas que ya son de segunda persona, sin nada delante (*entras*, *sales de*). Una línea con la frase y un sujeto propio («la luz
      // entra») es descripción y no se avisa, salvo que la frase abra la oración (el verificador: js/checks/commands.js).
      lead: ["puedes", "podrías", "podrias", "podrás", "podras", "debes", "deberías", "deberias", "quieres", "para"],
      second: ["entras", "sales de"]
    },
    // El español de España es el del juego: lo que el juego escribe (descripciones, líneas, nombres, pistas, finales) lleva las palabras
    // de la Península. `avoid`: palabras solo latinoamericanas; `prefer`: la de España para cada una. El verificador AVISA (nunca
    // rechaza) cuando un mundo en español usa una de `avoid` (js/check.js, regionalWarnings). Se leen como todas las palabras del
    // paquete (sin tildes, ñ = n), enteras. Lo que escribe el jugador no cambia: el intérprete entiende «agarra», «tomar»,
    // «platica»… y las listas de palabras de cada mundo guardan las dos formas.
    regional: {
      // Solo palabras que en España no se usan. Las que aquí también se dicen con otro sentido no están (Diego, 10 de diciembre de 2026): una lista no
      // sabe en qué sentido se escribe una palabra, y cambiarla sola daba español equivocado: «carro» (el de carga), «regadera» (la de regar),
      // «departamento» (el de unos almacenes), «manejar» (una herramienta), «jugo» (el de la carne), «recámara» (la de un arma), «boleto» (el de una rifa), «vos» (el de época).
      avoid: ["platicar", "plática", "pláticas", "rentar", "celular", "celulares",
              "computadora", "computadoras", "computador", "ahorita",
              "lindo", "linda", "lindos", "lindas", "chévere", "estacionar", "estacionamiento", "elevador", "elevadores",
              "frazada", "mesero", "mesera", "durazno", "frutilla", "palta", "frijol", "frijoles", "maní", "cacahuate",
              "pollera", "remera", "chompa", "cajuela", "popote", "chamaco", "pibe", "bacán", "chido",
              "chida", "órale", "ándale", "híjole", "enojarse", "enojado", "enojada"],
      prefer: { platicar: "charlar", plática: "charla",
                pláticas: "charlas", rentar: "alquilar", celular: "móvil", celulares: "móviles", computadora: "ordenador",
                computadoras: "ordenadores", computador: "ordenador",
                ahorita: "ahora mismo", lindo: "bonito", linda: "bonita",
                lindos: "bonitos", lindas: "bonitas", chévere: "genial", estacionar: "aparcar", estacionamiento: "aparcamiento",
                elevador: "ascensor", elevadores: "ascensores", frazada: "manta", mesero: "camarero", mesera: "camarera",
                durazno: "melocotón", frutilla: "fresa", palta: "aguacate", frijol: "judía", frijoles: "judías", maní: "cacahuete",
                cacahuate: "cacahuete", pollera: "falda", remera: "camiseta", chompa: "jersey", 
                cajuela: "maletero", popote: "pajita", chamaco: "chico", pibe: "chaval", bacán: "genial",
                chido: "guay", chida: "guay", órale: "venga", ándale: "venga", híjole: "vaya", enojarse: "enfadarse",
                enojado: "enfadado", enojada: "enfadada", }
    },
    articles: ["el", "la", "los", "las", "un", "una", "unos", "unas", "mi", "mis"],
    preps: ["hasta", "a", "al", "de", "del", "en", "con", "sobre", "bajo", "hacia", "para", "por", "dentro", "contra"],
    and: ["y", "e"],
    then: ["luego", "despues", "entonces"],
    it: ["lo", "la", "los", "las", "le", "les", "eso", "el", "ella", "ellos", "ellas"],
    // Lo que prefiere cada pronombre: género (g), número (pl) y si es una persona (person: un personaje, un objeto con
    // temas): «le», «les» y «él», «ella»… (tras una preposición: «habla con él») nunca son una cosa.
    pronouns: { lo: { g: "m", pl: false }, la: { g: "f", pl: false }, los: { g: "m", pl: true }, las: { g: "f", pl: true },
                le: { person: true }, les: { person: true, pl: true },
                el: { person: true, g: "m", pl: false }, ella: { person: true, g: "f", pl: false },
                ellos: { person: true, g: "m", pl: true }, ellas: { person: true, g: "f", pl: true } },
    // Lo particular del español al leer (js/parser.js). Un idioma nuevo pone aquí lo suyo.
    grammar: {
      fold: {},                                    // lo que escribe un teclado sin cierta letra (alemán: ß → ss): al leer, antes de quitar las tildes. La ñ no necesita nada: sin tilde es n, y «enseña» y «ensena» son la misma palabra
      elisions: {},                                // formas cortas que se escriben enteras antes de leer
      secondObject: ["con", "en", "sobre", "a", "al", "del", "contra", "por"],   // "abre la puerta CON la llave", "da la caracola AL portero"
      fromWords: ["de", "del"],                    // "saca la carta DE la botella": de dónde se saca una cosa
      // Pronombres pegados al verbo: "cógelo", "dáselo"; y la r del infinitivo para "tragarse" → "tragar".
      attached: { joined: true, hyphen: false, verbEndings: ["r"],
                  forms: ["selos", "selas", "selo", "sela", "los", "las", "lo", "la", "les", "le", "me", "te", "se", "nos"],
                  // "pregúntale (a)l portero": le solo repite a quien se nombra después
                  doubling: { forms: ["le", "les"], preps: ["a", "al"] },
                  // «dáselo»: se = a él / a ella, lo = la cosa («selo» → «le» + «lo»)
                  pairs: { selo: { person: "le", thing: "lo" }, sela: { person: "le", thing: "la" },
                           selos: { person: "le", thing: "los" }, selas: { person: "le", thing: "las" } } },
      speechTo: ["a", "al"],                       // a quién se dice: "di hola AL portero"
      polite: ["por favor"],                       // «un café, por favor»: pedirlo (ORDER), si la cosa viene de alguien
      about: ["sobre", "de", "del", "acerca de", "acerca del"],   // «habla con Dot SOBRE el té», «habla del té»: preguntar por ello (js/parser.js, talkedAbout)
      askFor: [],                                  // pedir algo es «pide té», «pídele té a Dot» (ORDER); «pregunta a Dot por el té» es preguntar sobre ello
      whom: ["a", "al"],                           // a quién se pregunta o se pide: «pregunta A Inés por el café», «pide A Inés un café»
      oneWords: ["uno", "una", "unos", "unas"],    // "la de hierro, UNA": responde a «¿Cuál quieres decir?» sin nombrar nada
      // Lo que lleva un verbo antes de su objeto, en las órdenes que escribe el motor (js/view.js, phraseFor: «Llamar a puerta») y en
      // las pistas (`{enter+}`: «Entrar EN puerta»). La a de persona va en los verbos que casi siempre son para alguien (despertar, besar,
      // hacer señas), y en trepar («Trepar a farol»). Un nombre que empieza por «el» se contrae con ella: «Trepar al último farol».
      verbPreps: { enter: "en", knock: "a", sit: "en", lie: "en", wave: "a", wake: "a", kiss: "a", climb: "a" },
      lateJoin: ["detras", "tras", "encima", "junto", "bajo", "debajo", "dentro"],   // preposiciones que unen dos cosas solo si la orden no se entiende sin ellas: "pon la caja DETRÁS DE la bobina" (js/parser.js, `read`); la segunda palabra («de», «a», «del», «al») ya se lee así
      lateJoinQuiet: ["de", "desde", "cerca", "lado"],   // lo mismo, pero solo si la lectura unida se entiende (nunca la respuesta de una que falla): «reclama la nota DE Eddie», «deja las botas CERCA DE la lámpara», «AL LADO DE», para un verbo propio del mundo; «saca la carta de la botella» es `fromWords`
      nameParts: ["del"],                          // pueden ser parte de un nombre: "la butaca DEL pasillo" es una sola cosa, no dos
      contractions: { al: ["a", "el"], del: ["de", "el"] },   // justo después del verbo se leen enteras: "sal DEL coche", "sube AL tren"; las órdenes del motor las contraen
      possessive: [],                              // el español no tiene forma posesiva tras un nombre: nada cambia
      lowerNames: true,                            // los nombres dentro de una frase, en minúscula ("lata de caramelos")
      gender: true,                                // las cosas llevan género (`words.g`) y las respuestas normales concuerdan con él
      // Las palabrillas con que el nombre de una cosa une sus palabras («foto DE la dársena»): una palabra del nombre que no es
      // sustantivo ni adjetivo de la cosa sigue leyéndose como esa cosa si es una de estas (js/names.js, covers).
      nameLittle: ["a", "el", "la", "los", "las", "un", "una", "de", "del", "al", "y", "en", "con", "para", "por"]
    },
    // Lo que cumple el texto de un mundo en español, como datos que leen las comprobaciones (js/checks/conventions.js, things.js): en
    // el código no hay ninguna regla escrita para el español. Un dato que falta es una regla que no se aplica a este idioma.
    conventions: {
      language: "Spanish",                         // su nombre, en inglés, como lo nombran los mensajes de las comprobaciones
      variety: "Spanish as spoken in Spain",       // la variedad en que está escrito el paquete (la nombrarán las peticiones del generador)
      // Lo que dice una persona va entre «…»; solo esas marcas (`only`: las comillas “…” y "…" se corrigen a ellas) y el punto final
      // va fuera de la marca de cierre (`stopOutside`: «Vamos». y no «Vamos.»).
      speech: { open: "«", close: "»", only: true, stopOutside: true },
      exclaim: "!¡",                               // los signos de exclamación: solo dentro de lo que dice una persona
      roomCaps: true,                              // el nombre de una sala va en mayúsculas
      // La narración tutea: estas formas, fuera de lo que dice un personaje, son un fallo (se dice la primera en el mensaje).
      register: { avoid: ["usted", "ustedes"], say: "tú" }
    },
    // Palabras alrededor de una orden que no añaden nada: delante solo si sigue un verbo o una dirección ("puedo
    // subir al tren"), detrás si queda algo ("sube al tren de todos modos").
    filler: {
      start: ["puedo", "podria", "quiero", "quisiera", "me gustaria", "necesito", "voy a", "vamos a", "intento",
              "intentar", "intenta", "trato de", "tratar de", "por favor", "ahora", "solo", "yo"],
      end: ["por favor", "de todos modos", "de todas formas", "igualmente", "ahora", "ya", "gracias", "si puedo", "si es posible"]
    },
    yes: ["si", "s", "vale", "ok", "claro", "venga"],
    no: ["no", "n", "nada"],
    // Cuánto dura un DORMIR (js/parser.js, sleepLength), tras el verbo o como respuesta a «¿Cuánto duermes?»: los nombres de las tres
    // respuestas (nap: una hora; few: cuatro; morning: hasta las 07:00 siguientes), «hasta» y una hora del día («hasta las 18:00»,
    // «hasta las seis de la tarde», «hasta mediodía»), un número y una unidad («3 horas», «una hora», «45 minutos») y palabras de más.
    sleep: {
      nap: ["una cabezada", "cabezada", "una siesta", "siesta", "una siestecita", "un rato", "un ratito", "un poco"],
      few: ["unas horas", "unas cuantas horas", "unas pocas horas", "algunas horas", "varias horas"],
      morning: ["hasta la mañana", "hasta mañana", "hasta por la mañana", "hasta el amanecer", "hasta el alba", "mañana", "la mañana",
                "toda la noche", "la noche entera", "la noche"],
      until: ["hasta las", "hasta la", "hasta"],
      hours: ["horas", "hora", "h"],
      minutes: ["minutos", "minuto", "min", "m"],
      numbers: { un: 1, una: 1, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10, once: 11, doce: 12 },
      am: ["de la mañana", "de la madrugada"], pm: ["de la tarde", "de la noche"],
      noon: ["mediodía", "el mediodía"], midnight: ["medianoche", "la medianoche"],
      filler: ["durante", "por", "como", "solo", "sólo", "unas", "favor"]
    }
  }
};
