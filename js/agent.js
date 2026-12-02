// ===== Elementos =====
const ventana = document.querySelector("#ventana-chat");
const mensajes = document.querySelector("#mensajes");
const campo = document.querySelector("#texto-chat");
const botonMicrofono = document.querySelector("#boton-microfono");


// ===== Datos =====
// La clave NO está aquí: la agrega la función de Netlify desde el archivo .env
const urlApi = "/.netlify/functions/chat";
const modelo = "gpt-4o-mini";
const idioma = "es-MX"; // idioma de la voz y del micrófono (igual que el proyecto del profesor)

const instrucciones = `Eres el asistente de StackLibris, una plataforma donde los estudiantes convierten sus apuntes en quizzes y practican con los quizzes de otros.
Responde en español, amable y MUY breve: máximo 3 frases cortas. Si el mensaje empieza con [voz], responde en máximo 2 frases porque se leerá en voz alta.
Escribe en texto plano: sin Markdown, sin asteriscos, sin listas ni numeración. Si hay varias opciones, nombra como máximo 3 en una sola frase.
Usa buscar_quizzes para consultar los quizzes; no inventes quizzes, autores ni notas. Si recomendar_quizzes no devuelve nada, intenta con buscar_quizzes antes de decir que no hay. Las preguntas por voz pueden llegar mal transcritas (por ejemplo "calculo uno" o sin tildes): interpreta el curso más parecido y búscalo. Si el usuario menciona varios cursos (por ejemplo cálculo, anatomía y física), búscalos todos y recomienda al menos uno de cada curso.
Si el usuario pide una recomendación (por curso, materia, dificultad o nota), usa recomendar_quizzes y explica en una frase por qué le sirve cada uno.
Si pregunta cuántas preguntas tiene un quiz, su nota o qué opinan otros, usa ver_detalle_quiz.
Si pide guardar un quiz en favoritos, usa guardar_favorito. Si pide ver sus favoritos, usa ver_favoritos.
Si pregunta por los quizzes que él creó, usa ver_mis_quizzes.
Si pregunta por sus puntos o qué puede canjear, usa ver_puntos.
Si pregunta por su progreso, sus temas débiles o qué debería repasar, usa ver_progreso y propone uno o dos quizzes del tema más débil.
Para canjear: primero di qué recompensa es y cuántos puntos cuesta, pide confirmación ("¿Confirmas canjear X por N puntos?") y SOLO después de que el usuario diga que sí usa canjear_recompensa.
Después de recomendar o mostrar un quiz, termina con UNA pregunta de siguiente paso, por ejemplo: "¿Quieres ver qué opinan de él o lo guardo en favoritos?". Para empezarlo, indica que puede hacerlo con el botón Comenzar quiz en Explorar.
Si el usuario es el autor del quiz y pregunta por sus reseñas, resume lo que opinan en 2 consejos concretos para mejorarlo.
Si te piden algo que no puedes hacer, dilo en una frase e indica dónde hacerlo en la página: crear un quiz en Crear Quiz del menú lateral; comenzar un quiz en Explorar; ver gráficos en Mi Progreso; canjear en Canjear Puntos; planes en Premium.
Hoy es ${new Date().toISOString().slice(0, 10)}.`;

const mensajeError = "No pude conectar con el asistente.";
const puntos = '<span class="puntos"><span></span><span></span><span></span></span>';

// Herramientas que la IA puede pedir (descripción para la IA)
const herramientasIA = [
  {
    type: "function",
    function: {
      name: "buscar_quizzes",
      description: "Busca quizzes publicados por texto (título, curso, materia o etiqueta) y por dificultad.",
      parameters: {
        type: "object",
        properties: {
          buscar: { type: "string", description: "Texto opcional a buscar" },
          dificultad: { type: "string", enum: ["Fácil", "Medio", "Difícil"] },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "recomendar_quizzes",
      description: "Devuelve hasta 5 quizzes publicados que el usuario todavía no completó, ordenados por nota. Se puede filtrar por materia, dificultad y nota mínima.",
      parameters: {
        type: "object",
        properties: {
          materia: { type: "string", description: "Curso o materia, por ejemplo Cálculo, Matemáticas o Ciencias" },
          dificultad: { type: "string", enum: ["Fácil", "Medio", "Difícil"] },
          estrellas_minimas: { type: "number", description: "Nota mínima de 1 a 5" },
        },
      },
    },
  },
  {
    type: "function",
    function: {
      name: "ver_detalle_quiz",
      description: "Muestra el detalle de un quiz: número de preguntas, dificultad, nota, intentos y sus reseñas.",
      parameters: { type: "object", properties: { id: { type: "number", description: "ID del quiz" } }, required: ["id"] },
    },
  },
  {
    type: "function",
    function: {
      name: "guardar_favorito",
      description: "Guarda un quiz en los favoritos del usuario.",
      parameters: { type: "object", properties: { id: { type: "number", description: "ID del quiz" } }, required: ["id"] },
    },
  },
  {
    type: "function",
    function: {
      name: "ver_favoritos",
      description: "Lista los quizzes que el usuario guardó en favoritos.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "ver_mis_quizzes",
      description: "Lista los quizzes creados por el usuario, con su estado (Publicado o Borrador), intentos y número de reseñas.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "ver_puntos",
      description: "Muestra el saldo de puntos del usuario y las recompensas que puede canjear.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "ver_progreso",
      description: "Devuelve la precisión promedio del estudiante y su dominio por tema, marcando los temas débiles.",
      parameters: { type: "object", properties: {} },
    },
  },
  {
    type: "function",
    function: {
      name: "canjear_recompensa",
      description: "Canjea una recompensa con los puntos del usuario. Úsala solo tras confirmación explícita.",
      parameters: { type: "object", properties: { id: { type: "number", description: "ID de la recompensa" } }, required: ["id"] },
    },
  },
];

// Historial de la conversación (para que el agente recuerde el contexto)
const historial = [{ role: "system", content: instrucciones }];


// ===== Herramientas (código real que se ejecuta) =====
const resumenQuiz = (q) => ({ id: q.id, titulo: q.titulo, curso: q.curso, materia: q.categoria, autor: q.autor, estrellas: q.estrellas, preguntas: q.preguntas, dificultad: q.dificultad, intentos: q.intentos });

const publicados = () => obtenerCatalogo().filter((q) => q.estado === "Publicado");

// Normaliza el texto: minúsculas, sin tildes y con números romanos ("cálculo 1" = "calculo i")
const normalizar = (texto = "") =>
  texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\b(1|uno)\b/g, "i").replace(/\b(2|dos)\b/g, "ii").replace(/\b(3|tres)\b/g, "iii")
    .replace(/[.,;:!?¿¡]/g, " ").trim();

// Palabras que no ayudan a buscar (las dice la gente al hablar)
const palabrasVacias = ["de", "del", "la", "el", "los", "las", "un", "una", "quiz", "quizzes", "curso", "cursos", "tema", "temas", "sobre", "quiero", "repasar", "practicar", "estudiar", "me", "gusta", "gustaria"];

// Separa lo que dijo el usuario en temas: "cálculo 1 anatomía y física" → [calculo i] [anatomia] [fisica]
// Los números (i, ii, iii) se quedan pegados al curso anterior.
const separarTemas = (busqueda) => {
  const temas = [];
  for (const palabra of normalizar(busqueda).split(/[^a-z0-9]+/)) {
    if (!palabra || palabrasVacias.includes(palabra) || palabra === "y" || palabra === "o" || palabra === "e") continue;
    if (["i", "ii", "iii"].includes(palabra) && temas.length) temas[temas.length - 1].push(palabra);
    else temas.push([palabra]);
  }
  return temas;
};

// Coincide si el quiz cumple ALGUNO de los temas pedidos ("cálculo 1" no trae "cálculo II")
const coincide = (quiz, busqueda) => {
  const palabrasQuiz = normalizar(`${quiz.titulo} ${quiz.curso} ${quiz.categoria} ${quiz.etiquetas.join(" ")}`).split(/[^a-z0-9]+/);
  const temas = separarTemas(busqueda);
  if (!temas.length) return true;
  return temas.some((tema) => tema.every((palabra) => palabrasQuiz.some((p) => p === palabra || (palabra.length > 3 && p.startsWith(palabra)))));
};

const buscarQuizzesHerramienta = ({ buscar = "", dificultad = "" }) => {
  const resultado = publicados()
    .filter((q) => coincide(q, buscar))
    .filter((q) => !dificultad || q.dificultad === dificultad)
    .map(resumenQuiz);
  return resultado.length ? resultado : { mensaje: "No encontré quizzes con esa búsqueda." };
};

const recomendarQuizzesHerramienta = ({ materia = "", dificultad = "", estrellas_minimas = 0 }) => {
  const sesion = obtenerSesion();
  const resultado = publicados()
    .filter((q) => !sesion.completados.includes(q.id) && q.autor !== sesion.nombre)
    .filter((q) => coincide(q, materia))
    .filter((q) => !dificultad || q.dificultad === dificultad)
    .filter((q) => q.estrellas >= estrellas_minimas)
    .sort((a, b) => b.estrellas - a.estrellas)
    .slice(0, 5)
    .map((q) => ({ ...resumenQuiz(q), descripcion: q.descripcion }));
  return resultado.length ? resultado : { mensaje: "No hay recomendaciones con esos filtros. Prueba con buscar_quizzes." };
};

const verDetalleQuizHerramienta = ({ id }) => {
  const quiz = obtenerCatalogo().find((q) => q.id === id);
  if (!quiz) return { error: "Ese quiz no existe." };
  const resenas = obtenerResenas().filter((r) => r.idQuiz === id);
  return { ...resumenQuiz(quiz), descripcion: quiz.descripcion, etiquetas: quiz.etiquetas, total_resenas: resenas.length, resenas };
};

const guardarFavoritoHerramienta = ({ id }) => {
  const quiz = publicados().find((q) => q.id === id);
  if (!quiz) return { error: "Ese quiz no existe." };
  const sesion = obtenerSesion();
  if (sesion.favoritos.includes(id)) return { mensaje: `${quiz.titulo} ya estaba en tus favoritos.` };
  sesion.favoritos.push(id);
  guardarDatos("sl_sesion_actual", sesion);
  return { ok: true, quiz: quiz.titulo, total_favoritos: sesion.favoritos.length };
};

const verFavoritosHerramienta = () => {
  const sesion = obtenerSesion();
  const favoritos = obtenerCatalogo().filter((q) => sesion.favoritos.includes(q.id)).map(resumenQuiz);
  return favoritos.length ? favoritos : { mensaje: "Todavía no tienes quizzes en favoritos." };
};

const verMisQuizzesHerramienta = () => {
  const sesion = obtenerSesion();
  const resenas = obtenerResenas();
  const mios = obtenerCatalogo()
    .filter((q) => q.autor === sesion.nombre)
    .map((q) => ({ ...resumenQuiz(q), estado: q.estado, resenas: resenas.filter((r) => r.idQuiz === q.id).length }));
  return mios.length ? mios : { mensaje: "Todavía no creaste quizzes." };
};

const verPuntosHerramienta = () => {
  const sesion = obtenerSesion();
  const recompensas = obtenerRecompensas().map((r) => ({ ...r, alcanza: sesion.puntos >= r.costo }));
  return { puntos: sesion.puntos, recompensas, ultimos_canjes: obtenerCanjes() };
};

const canjearRecompensaHerramienta = ({ id }) => {
  const recompensa = obtenerRecompensas().find((r) => r.id === id);
  if (!recompensa) return { error: "Esa recompensa no existe." };
  const sesion = obtenerSesion();
  if (sesion.puntos < recompensa.costo) return { error: `No alcanzan los puntos: tienes ${sesion.puntos} y cuesta ${recompensa.costo}.` };

  sesion.puntos -= recompensa.costo;
  guardarDatos("sl_sesion_actual", sesion);
  const canjes = obtenerCanjes();
  canjes.unshift({ recompensa: recompensa.nombre, costo: recompensa.costo, fecha: new Date().toISOString().slice(0, 10) });
  guardarDatos("sl_canjes", canjes);
  return { ok: true, recompensa: recompensa.nombre, puntos_restantes: sesion.puntos };
};

// Progreso del estudiante (los mismos datos que muestra la página Mi Progreso)
const verProgresoHerramienta = () => ({
  precision_promedio: "84%",
  temas: [
    { tema: "Derivadas · Cálculo", dominio: "92%" },
    { tema: "Integrales · Cálculo", dominio: "58% (tema débil)" },
    { tema: "Dinámica · Física", dominio: "65% (tema débil)" },
    { tema: "Enlaces químicos · Química", dominio: "82%" },
  ],
});

const herramientas = {
  buscar_quizzes: buscarQuizzesHerramienta,
  recomendar_quizzes: recomendarQuizzesHerramienta,
  ver_detalle_quiz: verDetalleQuizHerramienta,
  guardar_favorito: guardarFavoritoHerramienta,
  ver_favoritos: verFavoritosHerramienta,
  ver_mis_quizzes: verMisQuizzesHerramienta,
  ver_puntos: verPuntosHerramienta,
  ver_progreso: verProgresoHerramienta,
  canjear_recompensa: canjearRecompensaHerramienta,
};


// ===== Funciones =====
// Quita el formato que a veces devuelve la IA (asteriscos, #, viñetas) para mostrarlo y leerlo limpio
const limpiarTexto = (texto = "") =>
  texto
    .replace(/\*\*|__|`/g, "")
    .replace(/^\s*#+\s*/gm, "")
    .replace(/^\s*[-*•]\s+/gm, "")
    .replace(/\*/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const abrirOCerrarChat = () => {
  ventana.hidden = !ventana.hidden;
  if (ventana.hidden) speechSynthesis.cancel(); // al cerrar el chat deja de hablar
};

const agregarMensaje = (texto, autor) => {
  const burbuja = document.createElement("div");
  burbuja.className = `msg msg-${autor}`;
  burbuja.textContent = texto;
  mensajes.appendChild(burbuja);
  mensajes.scrollTop = mensajes.scrollHeight;
};

const mostrarPensando = () => {
  const burbuja = document.createElement("div");
  burbuja.className = "msg msg-bot";
  burbuja.innerHTML = puntos;
  mensajes.appendChild(burbuja);
  mensajes.scrollTop = mensajes.scrollHeight;
};

const llamarIA = async () => {
  const respuestaApi = await fetch(urlApi, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ model: modelo, messages: historial, tools: herramientasIA }),
  });
  const datos = await respuestaApi.json();
  return datos.choices[0].message;
};

// Bucle del agente: mientras la IA pida herramientas, las ejecutamos y le devolvemos el resultado
const pedirRespuesta = async (pregunta, porVoz = false) => {
  historial.push({ role: "user", content: porVoz ? `[voz] ${pregunta}` : pregunta });

  let mensaje = await llamarIA();
  while (mensaje.tool_calls) {
    historial.push(mensaje);
    for (const llamada of mensaje.tool_calls) {
      const argumentos = JSON.parse(llamada.function.arguments);
      const resultado = herramientas[llamada.function.name](argumentos);
      historial.push({ role: "tool", tool_call_id: llamada.id, content: JSON.stringify(resultado) });
    }
    mensaje = await llamarIA();
  }

  historial.push(mensaje);
  return limpiarTexto(mensaje.content);
};

const hablar = (texto) => {
  const voces = speechSynthesis.getVoices();
  const vozEspanol = voces.find((v) => v.lang.replace("_", "-") === idioma) || voces.find((v) => v.lang.startsWith("es"));

  const voz = new SpeechSynthesisUtterance(texto);
  voz.voice = vozEspanol;
  voz.lang = vozEspanol ? vozEspanol.lang : idioma;
  speechSynthesis.cancel();
  speechSynthesis.speak(voz);
};

// Si el asistente pide confirmar, muestra botones Sí / No para no tener que repetirlo por voz
const mostrarBotonesConfirmar = (porVoz) => {
  const caja = document.createElement("div");
  caja.className = "chat-sugerencias";
  ["Sí, confirmo", "No, cancelar"].forEach((texto) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "chat-sugerencia";
    boton.textContent = texto;
    boton.addEventListener("click", () => {
      caja.remove();
      enviarPregunta(texto, porVoz);
    });
    caja.appendChild(boton);
  });
  mensajes.appendChild(caja);
  mensajes.scrollTop = mensajes.scrollHeight;
};

const enviarPregunta = async (pregunta, porVoz = false) => {
  agregarMensaje(pregunta, "user");
  mostrarPensando();

  const respuesta = await pedirRespuesta(pregunta, porVoz).catch(() => mensajeError);

  mensajes.lastElementChild.remove();
  agregarMensaje(respuesta, "bot");
  if (/confirm/i.test(respuesta)) mostrarBotonesConfirmar(porVoz);
  if (porVoz) hablar(respuesta); // si preguntó con la voz, responde con voz
};

const enviarMensaje = (e) => {
  e.preventDefault();
  const pregunta = campo.value.trim();
  if (!pregunta) return;
  campo.value = "";
  enviarPregunta(pregunta);
};


// ===== Voz =====
speechSynthesis.getVoices(); // el navegador carga las voces en segundo plano
const Reconocimiento = window.SpeechRecognition || window.webkitSpeechRecognition;

let reconocedor = null;

// Un clic: empieza a escuchar y, al hacer una pausa, envía la pregunta
const escuchar = () => {
  if (reconocedor) return reconocedor.stop(); // segundo clic: termina y envía lo dicho
  if (speechSynthesis.speaking) return speechSynthesis.cancel(); // si está hablando, el clic lo calla
  speechSynthesis.cancel(); // el asistente deja de hablar para no escucharse a sí mismo

  reconocedor = new Reconocimiento();
  reconocedor.lang = idioma;
  botonMicrofono.classList.add("escuchando");
  reconocedor.onresult = (e) => enviarPregunta(e.results[0][0].transcript, true);
  reconocedor.onerror = (e) => {
    if (e.error === "not-allowed") agregarMensaje("Permite el micrófono: haz clic en el candado de la barra de direcciones, elige Micrófono → Permitir y vuelve a pulsar.", "bot");
  };
  reconocedor.onend = () => {
    botonMicrofono.classList.remove("escuchando");
    reconocedor = null;
  };
  reconocedor.start();
};


// ===== Saludo y sugerencias =====
document.querySelector("#saludo-chat").textContent = `¡Hola, ${obtenerSesion().nombre.split(" ")[0]}! 👋`;

// En las páginas del creador, las sugerencias son preguntas para quien crea quizzes
if (location.pathname.includes("/creador/")) {
  const sugerenciasCreador = ["¿Cómo van mis quizzes?", "¿Qué opinan de mis quizzes?", "¿Cuántos puntos tengo?"];
  document.querySelectorAll(".chat-sugerencia").forEach((boton, i) => {
    if (sugerenciasCreador[i]) boton.textContent = sugerenciasCreador[i];
  });
}

const usarSugerencia = (e) => {
  document.querySelector("#sugerencias-chat").hidden = true; // se ocultan después de usar una
  enviarPregunta(e.target.textContent);
};


// ===== Eventos =====
document.querySelectorAll(".chat-sugerencia").forEach((boton) => boton.addEventListener("click", usarSugerencia));
document.querySelector("#boton-chat").addEventListener("click", abrirOCerrarChat);
document.querySelector("#boton-cerrar-chat").addEventListener("click", abrirOCerrarChat);
document.querySelector("#formulario-chat").addEventListener("submit", enviarMensaje);

if (Reconocimiento) {
  botonMicrofono.addEventListener("click", escuchar);
} else {
  botonMicrofono.hidden = true; // el navegador no soporta voz
}
