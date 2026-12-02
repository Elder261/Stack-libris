// ===== Datos iniciales de StackLibris =====
// Se guardan en localStorage la primera vez que se leen (ver js/localstorage.js).
// Son los mismos quizzes, reseñas y recompensas que se ven en las pantallas.

const quizzesIniciales = [
  { id: 1, titulo: "Cálculo I - Derivadas", curso: "Cálculo I", categoria: "Matemáticas", autor: "Alex Rivera", estrellas: 4.8, preguntas: 20, dificultad: "Difícil", intentos: 120, estado: "Publicado", etiquetas: ["derivadas", "optimización"], descripcion: "Límites, derivadas y aplicaciones en preguntas de opción múltiple. Ideal para repasar antes del parcial." },
  { id: 2, titulo: "Física Básica", curso: "Física I", categoria: "Ciencias", autor: "Nico Rojas", estrellas: 4.9, preguntas: 10, dificultad: "Difícil", intentos: 95, estado: "Publicado", etiquetas: ["cinemática", "fuerzas"], descripcion: "Movimiento, fuerzas y energía con ejercicios cortos." },
  { id: 3, titulo: "Anatomía", curso: "Anatomía", categoria: "Ciencias", autor: "Alex Rivera", estrellas: 4.8, preguntas: 20, dificultad: "Medio", intentos: 80, estado: "Publicado", etiquetas: ["huesos", "músculos"], descripcion: "Sistemas del cuerpo humano: óseo, muscular y circulatorio." },
  { id: 4, titulo: "Historia del Arte", curso: "Historia del Arte", categoria: "Humanidades", autor: "Historia Arte", estrellas: 5, preguntas: 20, dificultad: "Difícil", intentos: 60, estado: "Publicado", etiquetas: ["renacimiento", "barroco"], descripcion: "Estilos y obras principales desde el Renacimiento hasta el arte moderno." },
  { id: 5, titulo: "Programación", curso: "Programación I", categoria: "Ciencias", autor: "Alex Piovena", estrellas: 4.8, preguntas: 15, dificultad: "Medio", intentos: 140, estado: "Publicado", etiquetas: ["algoritmos", "variables"], descripcion: "Variables, condicionales, bucles y funciones." },
  { id: 6, titulo: "Química", curso: "Química General", categoria: "Ciencias", autor: "Química Ana", estrellas: 4.8, preguntas: 12, dificultad: "Fácil", intentos: 70, estado: "Publicado", etiquetas: ["tabla periódica"], descripcion: "Tabla periódica, enlaces y reacciones básicas." },
  { id: 7, titulo: "Química Orgánica", curso: "Química Orgánica", categoria: "Ciencias", autor: "Dr. Smith", estrellas: 4.9, preguntas: 20, dificultad: "Difícil", intentos: 65, estado: "Publicado", etiquetas: ["hidrocarburos"], descripcion: "Hidrocarburos, grupos funcionales y nomenclatura." },
  { id: 8, titulo: "Cálculo II - Integrales", curso: "Cálculo II", categoria: "Matemáticas", autor: "Dr. Smith", estrellas: 4.9, preguntas: 18, dificultad: "Difícil", intentos: 88, estado: "Publicado", etiquetas: ["integrales"], descripcion: "Integrales definidas, indefinidas y métodos de integración." },
  { id: 9, titulo: "Álgebra Lineal", curso: "Álgebra Lineal", categoria: "Matemáticas", autor: "Dra. Jones", estrellas: 4.6, preguntas: 10, dificultad: "Difícil", intentos: 40, estado: "Publicado", etiquetas: ["matrices", "vectores"], descripcion: "Matrices, determinantes y espacios vectoriales." },
  { id: 10, titulo: "Anatomía Humana", curso: "Anatomía", categoria: "Ciencias", autor: "Dra. Jones", estrellas: 4.8, preguntas: 12, dificultad: "Medio", intentos: 55, estado: "Publicado", etiquetas: ["órganos"], descripcion: "Órganos y sistemas del cuerpo humano." },
  // Quizzes creados por Lucía Martínez (aparecen en Mis Quizzes)
  { id: 11, titulo: "Límites, derivadas e integrales", curso: "Cálculo I", categoria: "Matemáticas", autor: "Lucía Martínez", estrellas: 4.0, preguntas: 3, dificultad: "Medio", intentos: 24, estado: "Publicado", etiquetas: ["matemáticas", "cálculo", "universidad"], descripcion: "Repaso general de Cálculo I." },
  { id: 12, titulo: "Reglas de derivación", curso: "Cálculo I", categoria: "Matemáticas", autor: "Lucía Martínez", estrellas: 4.5, preguntas: 12, dificultad: "Medio", intentos: 86, estado: "Publicado", etiquetas: ["derivadas"], descripcion: "Regla de la potencia, producto, cociente y cadena." },
  { id: 13, titulo: "Límites y continuidad", curso: "Cálculo I", categoria: "Matemáticas", autor: "Lucía Martínez", estrellas: 4.3, preguntas: 10, dificultad: "Fácil", intentos: 52, estado: "Publicado", etiquetas: ["límites"], descripcion: "Límites laterales, al infinito y continuidad." },
  { id: 14, titulo: "Integración por partes", curso: "Cálculo I", categoria: "Matemáticas", autor: "Lucía Martínez", estrellas: 0, preguntas: 8, dificultad: "Difícil", intentos: 0, estado: "Borrador", etiquetas: ["integrales"], descripcion: "Método de integración por partes." },
];

const resenasIniciales = [
  { idQuiz: 11, autor: "Alba Ríos", estrellas: 5, fecha: "2026-10-28", texto: "Un repaso breve y muy útil. Las tres preguntas me ayudaron a distinguir cuándo usar límites, derivadas e integrales." },
  { idQuiz: 11, autor: "Mateo Vega", estrellas: 4, fecha: "2026-10-27", texto: "Buena mezcla de temas. Añadiría una explicación paso a paso en la pregunta de integrales." },
  { idQuiz: 11, autor: "Nora Soler", estrellas: 4, fecha: "2026-10-26", texto: "El nivel medio me parece adecuado. Vendría bien una pista en la de límites." },
  { idQuiz: 11, autor: "Leo Montes", estrellas: 3, fecha: "2026-10-25", texto: "Me sirvió para detectar dudas, pero tres preguntas se me hicieron pocas." },
  { idQuiz: 1, autor: "Camila Paz", estrellas: 5, fecha: "2026-10-20", texto: "Las explicaciones de cada respuesta son muy claras." },
  { idQuiz: 8, autor: "Diego Luna", estrellas: 5, fecha: "2026-10-18", texto: "Perfecto para practicar integrales antes del examen." },
];

const recompensasIniciales = [
  { id: 1, nombre: "Pack de estudio", descripcion: "3 plantillas para organizar tus repasos de cálculo.", tipo: "Digital", costo: 300 },
  { id: 2, nombre: "Modo enfoque · 7 días", descripcion: "Estudia sin distracciones y sigue tu progreso.", tipo: "Más popular", costo: 800 },
  { id: 3, nombre: "StackLibris Plus · 1 mes", descripcion: "Más quizzes y herramientas para aprender a tu ritmo.", tipo: "Premium", costo: 2000 },
];

// Usuario de prueba mientras no exista el login con JavaScript
const sesionInicial = { nombre: "Lucía Martínez", correo: "estudiante@upc.edu.pe", puntos: 1250, favoritos: [8, 9, 7], completados: [4, 5, 6, 7] };

// ===== Funciones para leer los datos =====
const obtenerCatalogo = () => leerDatos("sl_quizzes", quizzesIniciales);
const obtenerResenas = () => leerDatos("sl_resenas", resenasIniciales);
const obtenerRecompensas = () => leerDatos("sl_recompensas", recompensasIniciales);
// Usa el nombre del usuario que inició sesión (auth.js guarda "stacklibris_sesion_actual")
const obtenerSesion = () => {
  const sesion = leerDatos("sl_sesion_actual", sesionInicial);
  const login = JSON.parse(localStorage.getItem("stacklibris_sesion_actual") || "null");
  return login ? { ...sesion, nombre: login.nombre, correo: login.correo } : sesion;
};
const obtenerCanjes = () => leerDatos("sl_canjes", [{ recompensa: "Planificador de exámenes", costo: 200, fecha: "2026-09-30" }]);
