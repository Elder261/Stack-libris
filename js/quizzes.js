// ===== Elementos =====
// Subir apunte (PDF)
const formSubirApunte = document.querySelector("#formulario-subir-apunte");
const dropzonePdf = document.querySelector("#dropzone-pdf");
const inputPdf = document.querySelector("#archivo-pdf");
const contenedorArchivo = document.querySelector("#contenedor-archivo-pdf");
const errorPdf = document.querySelector("#mensaje-error-pdf");

// Revisar preguntas
const listaPreguntas = document.querySelector("#lista-preguntas");
const contadorPreguntas = document.querySelector("#contador-preguntas");
const formRevisar = document.querySelector("#formulario-revisar");
const botonAgregarPregunta = document.querySelector("#boton-agregar-pregunta");
const botonPublicarQuiz = document.querySelector("#boton-publicar-quiz");

// Categorizar quiz (etiquetas)
const formCategorizar = document.querySelector("#formulario-categorizar");
const contenedorEtiquetas = document.querySelector("#contenedor-etiquetas");
const listaEtiquetas = document.querySelector("#lista-etiquetas");
const campoEtiqueta = document.querySelector("#campo-etiqueta");
const contadorEtiquetas = document.querySelector("#contador-etiquetas");
const mensajeErrorEtiqueta = document.querySelector("#mensaje-error-etiqueta");

// Explorar y favoritos
const gridExplorar = document.querySelector("#resultados-explorar");
const buscadorExplorar = document.querySelector("#buscar");
const chipsExplorar = document.querySelectorAll("#chips-explorar .chip");
const vistaPreviaQuiz = document.querySelector("#vista-previa-quiz");
const tituloResultadosExplorar = document.querySelector("#titulo-resultados-explorar");

// Mi Progreso (diagnóstico IA)
const botonRepasarDebil = document.querySelector("#boton-repasar-debil");


// ===== Datos =====
const preguntasIniciales = [
  {
    id: 1,
    enunciado: "¿Cuál es la derivada de f(x) = x³?",
    subtema: "Derivadas",
    opciones: ["3x²", "x²", "3x", "x⁴ / 4"],
    correcta: 0,
    editando: false,
  },
  {
    id: 2,
    enunciado: "¿Cuál es el valor de lím (x → 0) sen(x) / x?",
    subtema: "Límites · x en radianes",
    opciones: ["0", "1", "∞", "No existe"],
    correcta: 1,
    editando: false,
  },
  {
    id: 3,
    enunciado: "¿Cuánto vale la integral definida ∫₀¹ 2x dx?",
    subtema: "Integrales",
    opciones: ["0", "2", "1", "1/2"],
    correcta: 2,
    editando: false,
  },
];

const quizzesComunidadIniciales = [
  {
    id: 101,
    titulo: "Cálculo I - Derivadas",
    autor: "Alex Rivera",
    iniciales: "AR",
    cargo: "Profesor Asociado",
    rating: "4.8 estrellas",
    cincoEstrellas: false,
    preguntasCount: 20,
    categoria: "Matemáticas",
    etiquetaExtra: "Difícil",
    tagClase: "tag--warning",
    actualizado: "Actualizado hace 3 días",
    completado: false,
    deshabilitado: false,
    descripcion: "Abarca temas clave como límites, derivadas y aplicaciones académicas, divididos en preguntas de opción múltiple con optimización. Perfecto para repasar tus conocimientos antes del parcial.",
    tagsPreview: ["Derivadas", "Optimización", "Matemáticas"],
  },
  {
    id: 102,
    titulo: "Física Básica",
    autor: "Nico Rojas",
    iniciales: "NR",
    cargo: "Tutor de Física",
    rating: "4.9 estrellas",
    cincoEstrellas: false,
    preguntasCount: 10,
    categoria: "Ciencias",
    etiquetaExtra: "Difícil",
    tagClase: "tag--warning",
    actualizado: "Actualizado hace 3 días",
    completado: false,
    deshabilitado: false,
    descripcion: "Ejercicios prácticos de cinemática, dinámica y leyes de Newton con diagramas de cuerpo libre paso a paso.",
    tagsPreview: ["Dinámica", "Leyes de Newton", "Ciencias"],
  },
  {
    id: 103,
    titulo: "Anatomía",
    autor: "Alex Rivera",
    iniciales: "AR",
    cargo: "Profesor Asociado",
    rating: "4.8 estrellas",
    cincoEstrellas: false,
    preguntasCount: 20,
    categoria: "Ciencias",
    etiquetaExtra: "Ciencias",
    tagClase: "tag--success",
    actualizado: "Actualizado hace 3 días",
    completado: false,
    deshabilitado: false,
    descripcion: "Repaso completo de sistemas musculoesquelético y cardiovascular orientado a evaluaciones prácticas.",
    tagsPreview: ["Anatomía", "Salud", "Ciencias"],
  },
  {
    id: 104,
    titulo: "Historia del Arte",
    autor: "Historia Arte",
    iniciales: "HA",
    cargo: "Comunidad StackLibris",
    rating: "5 estrellas",
    cincoEstrellas: true,
    preguntasCount: 20,
    categoria: "Humanidades",
    etiquetaExtra: "Difícil",
    tagClase: "tag--warning",
    actualizado: "Actualizado hace 3 días",
    completado: true,
    deshabilitado: false,
    descripcion: "Recorrido cronológico por las principales vanguardias artísticas del siglo XX y sus obras representativas.",
    tagsPreview: ["Arte", "Siglo XX", "Vanguardias"],
  },
  {
    id: 105,
    titulo: "Programación",
    autor: "Alex Piovena",
    iniciales: "AP",
    cargo: "Desarrollador Frontend",
    rating: "4.8 estrellas",
    cincoEstrellas: false,
    preguntasCount: 15,
    categoria: "Ciencias",
    etiquetaExtra: "Ciencias",
    tagClase: "tag--success",
    actualizado: "Actualizado hace 3 días",
    completado: true,
    deshabilitado: false,
    descripcion: "Fundamentos de lógica, estructuras de datos y algoritmos aplicados a problemas universitarios.",
    tagsPreview: ["Algoritmos", "Lógica", "Ciencias"],
  },
  {
    id: 106,
    titulo: "Química",
    autor: "Química Ana",
    iniciales: "QA",
    cargo: "Docente de Química",
    rating: "4.8 estrellas",
    cincoEstrellas: false,
    preguntasCount: 12,
    categoria: "Ciencias",
    etiquetaExtra: "Ciencias",
    tagClase: "tag--success",
    actualizado: "Actualizado hace 3 días",
    completado: true,
    deshabilitado: true,
    descripcion: "Enlaces químicos, estequiometría y balanceo de ecuaciones para exámenes parciales.",
    tagsPreview: ["Enlaces", "Estequiometría", "Ciencias"],
  },
];

const etiquetasIniciales = ["matemáticas", "cálculo", "universidad"];
const maxEtiquetas = 5;
const maxTamanoPdfBytes = 20 * 1024 * 1024; // 20 MB

let filtroActivoExplorar = "Todos";
let quizSeleccionadoId = 101;
let urlTemporalPdf = null;

const iconoEditar = '<svg class="topbar__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/></svg>';
const iconoGuardar = '<svg class="topbar__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>';
const iconoEliminar = '<svg class="topbar__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>';

const obtenerApunteActual = () => leerDatos("stacklibris_apunte_actual", null);
const guardarApunteActual = (apunte) => guardarDatos("stacklibris_apunte_actual", apunte);

const obtenerPreguntas = () => leerDatos("stacklibris_borrador_preguntas", preguntasIniciales);
const guardarPreguntas = (preguntas) => guardarDatos("stacklibris_borrador_preguntas", preguntas);

const obtenerEtiquetas = () => leerDatos("stacklibris_borrador_etiquetas", etiquetasIniciales);
const guardarEtiquetas = (etiquetas) => guardarDatos("stacklibris_borrador_etiquetas", etiquetas);

const obtenerFavoritos = () => leerDatos("stacklibris_favoritos", [101]);
const guardarFavoritos = (favoritos) => guardarDatos("stacklibris_favoritos", favoritos);

const obtenerQuizzes = () => leerDatos("stacklibris_lista_quizzes", []);
const crearQuiz = (quiz) => {
  const quizzes = obtenerQuizzes();
  const ids = quizzes.map((q) => q.id);
  quiz.id = Math.max(0, ...ids) + 1;
  quizzes.unshift(quiz);
  guardarDatos("stacklibris_lista_quizzes", quizzes);
};


// ===== Funciones =====
const escaparAtributo = (texto) => String(texto).replace(/"/g, "&quot;");

// --- 1. Subir y mostrar archivo PDF ---
const formatearTamanoArchivo = (bytes) => {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace(".", ",")} MB`;
};

const mostrarArchivoPdf = () => {
  const archivo = obtenerApunteActual();
  if (!contenedorArchivo) return;

  if (!archivo) {
    contenedorArchivo.innerHTML = "";
    return;
  }

  const enlaceVer = urlTemporalPdf
    ? `<a href="${urlTemporalPdf}" target="_blank" rel="noopener" class="app-section__link">Ver PDF</a>`
    : "";

  contenedorArchivo.innerHTML = `
    <div class="file-item">
      <span aria-hidden="true">🗎</span>
      <p class="file-item__name">${archivo.nombre} <small>${archivo.tamano} · PDF listo para generar</small></p>
      ${enlaceVer}
      <span class="tag tag--success">Cargado</span>
      <button type="button" class="file-item__remove" onclick="quitarArchivoPdf()" aria-label="Quitar archivo">×</button>
    </div>`;
};

const procesarArchivoPdf = (file) => {
  if (!file) return;
  if (errorPdf) errorPdf.textContent = "";

  const esPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!esPdf) {
    if (errorPdf) errorPdf.textContent = "ⓘ Solo se permiten archivos en formato PDF.";
    return;
  }

  if (file.size > maxTamanoPdfBytes) {
    if (errorPdf) errorPdf.textContent = "ⓘ El archivo supera el límite máximo de 20 MB.";
    return;
  }

  if (urlTemporalPdf) URL.revokeObjectURL(urlTemporalPdf);
  urlTemporalPdf = URL.createObjectURL(file);

  guardarApunteActual({
    nombre: file.name,
    tamano: formatearTamanoArchivo(file.size),
    fecha: new Date().toISOString().slice(0, 10),
  });

  mostrarArchivoPdf();
};

const quitarArchivoPdf = () => {
  if (urlTemporalPdf) {
    URL.revokeObjectURL(urlTemporalPdf);
    urlTemporalPdf = null;
  }
  localStorage.removeItem("stacklibris_apunte_actual");
  if (inputPdf) inputPdf.value = "";
  if (errorPdf) errorPdf.textContent = "";
  mostrarArchivoPdf();
};

const validarSubidaApunte = (e) => {
  if (!obtenerApunteActual()) {
    e.preventDefault();
    if (errorPdf) errorPdf.textContent = "ⓘ Selecciona o arrastra un archivo PDF antes de generar el quiz.";
  }
};


// --- 2. Revisar preguntas y respuestas ---
const crearHtmlOpcionLectura = (opcion, idx, pregunta) => `
  <label class="answer-option">
    <input type="radio" name="correcta-${pregunta.id}" value="${idx}" ${idx === pregunta.correcta ? "checked" : ""} onchange="cambiarRespuestaCorrecta(${pregunta.id}, ${idx})">
    ${opcion}
    <span class="answer-option__correct-label">Correcta</span>
  </label>`;

const crearHtmlOpcionEdicion = (opcion, idx, pregunta) => `
  <label class="answer-option">
    <input type="radio" name="correcta-${pregunta.id}" value="${idx}" ${idx === pregunta.correcta ? "checked" : ""} onchange="cambiarRespuestaCorrecta(${pregunta.id}, ${idx})">
    <input type="text" id="edit-opcion-${pregunta.id}-${idx}" class="field__input question-edit__option-input" value="${escaparAtributo(opcion)}" placeholder="Escribe una alternativa..." onclick="event.stopPropagation()">
    <button type="button" class="question-edit__remove-opt" onclick="event.preventDefault(); eliminarOpcion(${pregunta.id}, ${idx})" aria-label="Eliminar respuesta">×</button>
  </label>`;

const crearHtmlPregunta = (pregunta, index) => {
  const numero = String(index + 1).padStart(2, "0");

  if (pregunta.editando) {
    return `
      <article class="question-card">
        <div class="question-card__head">
          <span class="question-card__num">${numero}</span>
          <div class="question-card__title question-edit__group">
            <input type="text" id="edit-enunciado-${pregunta.id}" class="field__input" value="${escaparAtributo(pregunta.enunciado)}" placeholder="Escribe el enunciado de la pregunta...">
            <input type="text" id="edit-subtema-${pregunta.id}" class="field__input field__input--sm" value="${escaparAtributo(pregunta.subtema)}" placeholder="Subtema (ej. Derivadas)">
          </div>
          <div class="question-card__tools">
            <button type="button" class="icon-btn icon-btn--save" onclick="guardarEdicionPregunta(${pregunta.id})" aria-label="Guardar pregunta ${numero}">${iconoGuardar}</button>
            <button type="button" class="icon-btn icon-btn--danger" onclick="eliminarPregunta(${pregunta.id})" aria-label="Eliminar pregunta ${numero}">${iconoEliminar}</button>
          </div>
        </div>
        <fieldset class="question-card__options">
          <legend class="sr-only">Edita las alternativas y marca la respuesta correcta</legend>
          ${pregunta.opciones.map((op, idx) => crearHtmlOpcionEdicion(op, idx, pregunta)).join("")}
          <button type="button" class="btn btn--outline question-edit__add-opt" onclick="agregarOpcion(${pregunta.id})">+ Añadir alternativa</button>
        </fieldset>
        <p class="question-edit__error" id="error-pregunta-${pregunta.id}"></p>
      </article>`;
  }

  return `
    <article class="question-card">
      <div class="question-card__head">
        <span class="question-card__num">${numero}</span>
        <h2 class="question-card__title">${pregunta.enunciado} <small>${pregunta.subtema}</small></h2>
        <div class="question-card__tools">
          <button type="button" class="icon-btn" onclick="activarEdicionPregunta(${pregunta.id})" aria-label="Editar pregunta ${numero}">${iconoEditar}</button>
          <button type="button" class="icon-btn icon-btn--danger" onclick="eliminarPregunta(${pregunta.id})" aria-label="Eliminar pregunta ${numero}">${iconoEliminar}</button>
        </div>
      </div>
      <fieldset class="question-card__options">
        <legend class="sr-only">Marca la respuesta correcta</legend>
        ${pregunta.opciones.map((op, idx) => crearHtmlOpcionLectura(op, idx, pregunta)).join("")}
      </fieldset>
    </article>`;
};

const mostrarPreguntas = () => {
  const preguntas = obtenerPreguntas();
  const total = preguntas.length;

  if (contadorPreguntas) {
    contadorPreguntas.textContent = total === 1 ? "1 pregunta generada" : `${total} preguntas generadas`;
  }

  if (total === 0) {
    listaPreguntas.innerHTML = '<p class="panel empty-questions-msg">No hay preguntas en este quiz. Agrega al menos una pregunta para continuar.</p>';
    if (botonPublicarQuiz) botonPublicarQuiz.disabled = true;
    return;
  }

  if (botonPublicarQuiz) botonPublicarQuiz.disabled = false;
  listaPreguntas.innerHTML = preguntas.map(crearHtmlPregunta).join("");
};

const sincronizarBorradorEdicion = (pregunta) => {
  const campoEnunciado = document.querySelector(`#edit-enunciado-${pregunta.id}`);
  const campoSubtema = document.querySelector(`#edit-subtema-${pregunta.id}`);
  if (campoEnunciado) pregunta.enunciado = campoEnunciado.value;
  if (campoSubtema) pregunta.subtema = campoSubtema.value;

  pregunta.opciones = pregunta.opciones.map((op, idx) => {
    const campoOp = document.querySelector(`#edit-opcion-${pregunta.id}-${idx}`);
    return campoOp ? campoOp.value : op;
  });
};

const activarEdicionPregunta = (id) => {
  const preguntas = obtenerPreguntas();
  const pregunta = preguntas.find((p) => p.id === id);
  if (!pregunta) return;

  pregunta.editando = true;
  guardarPreguntas(preguntas);
  mostrarPreguntas();
};

const guardarEdicionPregunta = (id) => {
  const preguntas = obtenerPreguntas();
  const pregunta = preguntas.find((p) => p.id === id);
  if (!pregunta) return;

  sincronizarBorradorEdicion(pregunta);
  const errorEl = document.querySelector(`#error-pregunta-${id}`);

  if (!pregunta.enunciado.trim() || pregunta.opciones.some((op) => !op.trim())) {
    if (errorEl) errorEl.textContent = "ⓘ Completa el enunciado y todas las alternativas antes de guardar.";
    return;
  }

  pregunta.enunciado = pregunta.enunciado.trim();
  pregunta.subtema = pregunta.subtema.trim();
  pregunta.opciones = pregunta.opciones.map((op) => op.trim());
  pregunta.editando = false;

  guardarPreguntas(preguntas);
  mostrarPreguntas();
};

const eliminarPregunta = (id) => {
  if (!confirm("¿Eliminar esta pregunta?")) return;
  const preguntas = obtenerPreguntas().filter((p) => p.id !== id);
  guardarPreguntas(preguntas);
  mostrarPreguntas();
};

const cambiarRespuestaCorrecta = (idPregunta, indiceOpcion) => {
  const preguntas = obtenerPreguntas();
  const pregunta = preguntas.find((p) => p.id === idPregunta);
  if (!pregunta) return;

  if (pregunta.editando) sincronizarBorradorEdicion(pregunta);
  pregunta.correcta = indiceOpcion;
  guardarPreguntas(preguntas);
};

const eliminarOpcion = (idPregunta, indiceOpcion) => {
  const preguntas = obtenerPreguntas();
  const pregunta = preguntas.find((p) => p.id === idPregunta);
  if (!pregunta) return;

  if (pregunta.opciones.length <= 2) {
    alert("Cada pregunta debe tener al menos 2 alternativas.");
    return;
  }

  sincronizarBorradorEdicion(pregunta);
  pregunta.opciones.splice(indiceOpcion, 1);
  if (pregunta.correcta >= pregunta.opciones.length) {
    pregunta.correcta = 0;
  }

  guardarPreguntas(preguntas);
  mostrarPreguntas();
};

const agregarOpcion = (idPregunta) => {
  const preguntas = obtenerPreguntas();
  const pregunta = preguntas.find((p) => p.id === idPregunta);
  if (!pregunta) return;

  if (pregunta.opciones.length >= 5) {
    alert("Puedes colocar un máximo de 5 alternativas por pregunta.");
    return;
  }

  sincronizarBorradorEdicion(pregunta);
  pregunta.opciones.push("");
  guardarPreguntas(preguntas);
  mostrarPreguntas();
};

const agregarNuevaPregunta = () => {
  const preguntas = obtenerPreguntas();
  const ids = preguntas.map((p) => p.id);
  const nueva = {
    id: Math.max(0, ...ids) + 1,
    enunciado: "Nueva pregunta",
    subtema: "General",
    opciones: ["Opción A", "Opción B", "Opción C", "Opción D"],
    correcta: 0,
    editando: true,
  };

  preguntas.push(nueva);
  guardarPreguntas(preguntas);
  mostrarPreguntas();
};

const validarRevisionAntesDeContinuar = (e) => {
  const preguntas = obtenerPreguntas();
  if (preguntas.some((p) => p.editando)) {
    e.preventDefault();
    alert("Guarda los cambios de la pregunta que estás editando antes de continuar.");
  }
};


// --- 3. Etiquetas y publicación (Categorizar Quiz) ---
const crearHtmlEtiqueta = (etiqueta, index) => `
  <span class="tag-input__chip">
    <span>${etiqueta}</span>
    <button type="button" class="tag-input__remove" onclick="eliminarEtiqueta(${index})" aria-label="Eliminar etiqueta ${etiqueta}">×</button>
  </span>`;

const mostrarErrorEtiqueta = (mensaje) => {
  contenedorEtiquetas.classList.add("tag-input--error");
  mensajeErrorEtiqueta.textContent = `ⓘ ${mensaje}`;
};

const limpiarErrorEtiqueta = () => {
  contenedorEtiquetas.classList.remove("tag-input--error");
  mensajeErrorEtiqueta.textContent = "";
};

const mostrarEtiquetas = () => {
  const etiquetas = obtenerEtiquetas();
  listaEtiquetas.innerHTML = etiquetas.map(crearHtmlEtiqueta).join("");

  const restantes = maxEtiquetas - etiquetas.length;
  if (contadorEtiquetas) {
    contadorEtiquetas.textContent = `${etiquetas.length} de ${maxEtiquetas} etiquetas · Presiona Enter para añadir (${restantes} disponibles).`;
  }

  campoEtiqueta.placeholder = etiquetas.length >= maxEtiquetas
    ? "Límite de 5 etiquetas alcanzado"
    : "Añadir etiqueta...";
};

const agregarEtiqueta = (valorCrudo) => {
  const limpia = valorCrudo.replace(/,/g, "").trim().toLowerCase();
  if (!limpia) {
    campoEtiqueta.value = "";
    return false;
  }

  const etiquetas = obtenerEtiquetas();

  if (limpia.length < 2) {
    mostrarErrorEtiqueta("La etiqueta debe tener al menos 2 caracteres.");
    return false;
  }

  if (etiquetas.length >= maxEtiquetas) {
    mostrarErrorEtiqueta(`Solo puedes usar hasta ${maxEtiquetas} etiquetas.`);
    return false;
  }

  if (etiquetas.includes(limpia)) {
    mostrarErrorEtiqueta(`La etiqueta "${limpia}" ya fue agregada.`);
    return false;
  }

  limpiarErrorEtiqueta();
  etiquetas.push(limpia);
  guardarEtiquetas(etiquetas);
  campoEtiqueta.value = "";
  mostrarEtiquetas();
  return true;
};

const eliminarEtiqueta = (index) => {
  const etiquetas = obtenerEtiquetas().filter((_, i) => i !== index);
  guardarEtiquetas(etiquetas);
  limpiarErrorEtiqueta();
  mostrarEtiquetas();
  campoEtiqueta.focus();
};

const manejarTeclasEtiqueta = (e) => {
  if (e.key === "Enter" || e.key === ",") {
    e.preventDefault();
    agregarEtiqueta(campoEtiqueta.value);
  } else if (e.key === "Backspace" && campoEtiqueta.value === "") {
    const etiquetas = obtenerEtiquetas();
    if (etiquetas.length > 0) eliminarEtiqueta(etiquetas.length - 1);
  }
};

const publicarQuiz = (e) => {
  e.preventDefault();

  if (campoEtiqueta.value.trim() !== "" && !agregarEtiqueta(campoEtiqueta.value)) {
    return;
  }

  const etiquetas = obtenerEtiquetas();
  if (etiquetas.length === 0) {
    mostrarErrorEtiqueta("Agrega al menos 1 etiqueta para que otros encuentren tu quiz.");
    campoEtiqueta.focus();
    return;
  }

  const nuevoQuiz = {
    curso: document.querySelector("#curso").value,
    tema: document.querySelector("#tema").value.trim(),
    etiquetas,
    dificultad: formCategorizar.querySelector('input[name="dificultad"]:checked').value,
    preguntas: obtenerPreguntas(),
    estado: "Publicado",
    fecha: new Date().toISOString().slice(0, 10),
  };

  crearQuiz(nuevoQuiz);
  location.href = "mis-quizzes.html";
};


// --- 4. Explorar y Favoritos ---
const crearHtmlTarjetaExplorar = (quiz) => {
  const esFavorito = obtenerFavoritos().includes(quiz.id);
  const badgeCompletado = quiz.completado ? '<span class="practice-card__badge">Completado</span>' : "";
  const botonAccion = quiz.deshabilitado
    ? '<span class="btn btn--disabled btn--block practice-card__btn" aria-disabled="true">Comenzar quiz</span>'
    : '<a href="quiz.html" class="btn btn--primary btn--block practice-card__btn">Comenzar quiz</a>';

  return `
    <article class="practice-card ${quiz.id === quizSeleccionadoId ? "practice-card--selected" : ""}" onclick="seleccionarQuizVistaPrevia(${quiz.id})">
      ${badgeCompletado}
      <div class="practice-card__head">
        <h2 class="practice-card__title">${quiz.titulo}</h2>
        <button type="button" class="practice-card__fav ${esFavorito ? "practice-card__fav--active" : ""}" onclick="event.stopPropagation(); alternarFavorito(${quiz.id})" aria-label="${esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}" title="${esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}">
          ${esFavorito ? "♥" : "♡"}
        </button>
      </div>
      <p class="practice-card__meta">Por ${quiz.autor} <span class="practice-card__rating">★ ${quiz.rating}</span></p>
      <div class="practice-card__tags">
        <span class="tag">${quiz.preguntasCount} preguntas</span>
        <span class="tag ${quiz.tagClase}">${quiz.etiquetaExtra}</span>
      </div>
      <p class="practice-card__updated">${quiz.actualizado}</p>
      ${botonAccion}
    </article>`;
};

const mostrarVistaPreviaQuiz = () => {
  if (!vistaPreviaQuiz) return;
  const quiz = quizzesComunidadIniciales.find((q) => q.id === quizSeleccionadoId) || quizzesComunidadIniciales[0];
  const esFavorito = obtenerFavoritos().includes(quiz.id);

  vistaPreviaQuiz.innerHTML = `
    <div class="practice-card__head">
      <h2 class="quiz-preview__title">${quiz.titulo}</h2>
      <button type="button" class="practice-card__fav ${esFavorito ? "practice-card__fav--active" : ""}" onclick="alternarFavorito(${quiz.id})" aria-label="${esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}">
        ${esFavorito ? "♥" : "♡"}
      </button>
    </div>
    <div class="quiz-preview__author">
      <span class="sidebar__avatar">${quiz.iniciales}</span>
      <p>${quiz.autor} <small>${quiz.cargo}</small></p>
    </div>
    <p class="quiz-preview__desc">${quiz.descripcion}</p>
    <div class="quiz-preview__tags">
      ${quiz.tagsPreview.map((t, i) => `<span class="tag ${i === 2 ? "tag--success" : ""}">${t}</span>`).join("")}
    </div>
    <p class="quiz-preview__desc">${quiz.preguntasCount} preguntas</p>
    <a href="quiz.html" class="btn btn--primary btn--block btn--pill">Iniciar práctica</a>`;
};

const mostrarQuizzesExplorar = () => {
  if (!gridExplorar) return;
  const texto = buscadorExplorar ? buscadorExplorar.value.trim().toLowerCase() : "";
  const favoritos = obtenerFavoritos();

  const filtrados = quizzesComunidadIniciales.filter((quiz) => {
    const coincideTexto = `${quiz.titulo} ${quiz.autor} ${quiz.categoria} ${quiz.tagsPreview.join(" ")}`.toLowerCase().includes(texto);
    if (!coincideTexto) return false;

    if (filtroActivoExplorar === "Favoritos") return favoritos.includes(quiz.id);
    if (filtroActivoExplorar === "5 estrellas") return quiz.cincoEstrellas;
    if (filtroActivoExplorar === "Matemáticas") return quiz.categoria === "Matemáticas";
    if (filtroActivoExplorar === "Ciencias") return quiz.categoria === "Ciencias";
    return true;
  });

  if (tituloResultadosExplorar) {
    tituloResultadosExplorar.textContent = filtroActivoExplorar === "Favoritos"
      ? `Mis favoritos (${filtrados.length})`
      : "Resultados de búsqueda";
  }

  if (filtrados.length === 0) {
    gridExplorar.innerHTML = '<p class="panel empty-questions-msg">No se encontraron quizzes con ese filtro. Haz clic en ♥ en cualquier tarjeta para guardarlo en favoritos.</p>';
    return;
  }

  gridExplorar.innerHTML = filtrados.map(crearHtmlTarjetaExplorar).join("");
  mostrarVistaPreviaQuiz();
};

const alternarFavorito = (idQuiz) => {
  const favoritos = obtenerFavoritos();
  const actualizados = favoritos.includes(idQuiz)
    ? favoritos.filter((id) => id !== idQuiz)
    : [...favoritos, idQuiz];

  guardarFavoritos(actualizados);
  mostrarQuizzesExplorar();
};

const seleccionarQuizVistaPrevia = (idQuiz) => {
  quizSeleccionadoId = idQuiz;
  mostrarQuizzesExplorar();
};

const cambiarFiltroExplorar = (chipSeleccionado) => {
  chipsExplorar.forEach((c) => c.classList.remove("chip--active"));
  chipSeleccionado.classList.add("chip--active");
  filtroActivoExplorar = chipSeleccionado.dataset.filtro || "Todos";
  mostrarQuizzesExplorar();
};


// --- 5. Mi Progreso (Abrir chat de IA manualmente) ---
const abrirChatIA = () => {
  const ventanaChat = document.querySelector("#ventana-chat");
  const campoChat = document.querySelector("#texto-chat");
  if (!ventanaChat) return;

  ventanaChat.hidden = false;
  if (campoChat) campoChat.focus();
};


// ===== Eventos =====
if (formSubirApunte) {
  mostrarArchivoPdf();
  inputPdf.addEventListener("change", (e) => procesarArchivoPdf(e.target.files[0]));
  dropzonePdf.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzonePdf.classList.add("dropzone--dragging");
  });
  dropzonePdf.addEventListener("dragleave", () => dropzonePdf.classList.remove("dropzone--dragging"));
  dropzonePdf.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzonePdf.classList.remove("dropzone--dragging");
    procesarArchivoPdf(e.dataTransfer.files[0]);
  });
  formSubirApunte.addEventListener("submit", validarSubidaApunte);
}

if (listaPreguntas) {
  obtenerPreguntas();
  mostrarPreguntas();
  botonAgregarPregunta.addEventListener("click", agregarNuevaPregunta);
  formRevisar.addEventListener("submit", validarRevisionAntesDeContinuar);
}

if (formCategorizar) {
  obtenerEtiquetas();
  mostrarEtiquetas();
  contenedorEtiquetas.addEventListener("click", (e) => {
    if (!e.target.closest(".tag-input__remove")) campoEtiqueta.focus();
  });
  campoEtiqueta.addEventListener("keydown", manejarTeclasEtiqueta);
  campoEtiqueta.addEventListener("input", limpiarErrorEtiqueta);
  formCategorizar.addEventListener("submit", publicarQuiz);
}

if (gridExplorar) {
  obtenerFavoritos();
  mostrarQuizzesExplorar();
  if (buscadorExplorar) buscadorExplorar.addEventListener("input", mostrarQuizzesExplorar);
  chipsExplorar.forEach((chip) => {
    chip.addEventListener("click", (e) => {
      e.preventDefault();
      cambiarFiltroExplorar(chip);
    });
  });
}

if (botonRepasarDebil) {
  botonRepasarDebil.addEventListener("click", abrirChatIA);
}