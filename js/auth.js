// ===== Elementos =====
const formLogin = document.querySelector("#formulario-login");
const formRegistro = document.querySelector("#formulario-registro");
const enlacesProtegidos = document.querySelectorAll("[data-requiere-registro]");
const accionesNavbarLanding = document.querySelector("#acciones-navbar-landing");
const nombreUsuarioSidebar = document.querySelector(".sidebar__user-name");
const avatarUsuarioSidebar = document.querySelector(".sidebar__avatar");


// ===== Datos =====
const usuariosIniciales = [
  { nombre: "Lucía Martínez", correo: "lucia.martinez@upc.edu.pe", contrasena: "12345678", rol: "Estudiante" },
];

const obtenerUsuarios = () => leerDatos("stacklibris_lista_usuarios", usuariosIniciales);

const crearUsuario = (usuario) => {
  const usuarios = obtenerUsuarios();
  usuarios.push(usuario);
  guardarDatos("stacklibris_lista_usuarios", usuarios);
};

const obtenerIniciales = (nombre) => {
  const partes = nombre.trim().split(/\s+/);
  return partes.slice(0, 2).map((p) => p[0].toUpperCase()).join("");
};


// ===== Funciones =====
const protegerEnlaceLanding = (e) => {
  const sesion = leerDatos("stacklibris_sesion_actual", null);
  if (sesion) return;

  e.preventDefault();
  const destino = e.currentTarget.getAttribute("href");
  if (destino) guardarDatos("stacklibris_redireccion", destino);
  location.href = "Pages/Auth/Signup.html";
};

const actualizarNavbarLanding = () => {
  const sesion = leerDatos("stacklibris_sesion_actual", null);
  if (!sesion || !accionesNavbarLanding) return;

  accionesNavbarLanding.innerHTML = `
    <a href="Pages/estudiante/inicio.html" class="btn btn--text">Hola, ${sesion.nombre.split(" ")[0]}</a>
    <a href="Pages/estudiante/inicio.html" class="btn btn--primary">Mi espacio</a>`;
};

const registrarUsuario = (e) => {
  e.preventDefault();

  const nombre = document.querySelector("#registro-nombre").value.trim();
  const correo = document.querySelector("#registro-correo").value.trim().toLowerCase();
  const contrasena = document.querySelector("#registro-contrasena").value;
  const confirmar = document.querySelector("#registro-confirmar").value;
  const errorCorreo = document.querySelector("#error-registro-correo");
  const errorConfirmar = document.querySelector("#error-registro-confirmar");

  if (errorCorreo) errorCorreo.hidden = true;
  if (errorConfirmar) errorConfirmar.hidden = true;

  if (obtenerUsuarios().some((u) => u.correo === correo)) {
    if (errorCorreo) {
      errorCorreo.textContent = "ⓘ Este correo ya está registrado.";
      errorCorreo.hidden = false;
    }
    return;
  }

  if (contrasena !== confirmar) {
    if (errorConfirmar) {
      errorConfirmar.textContent = "ⓘ La contraseña no es la misma.";
      errorConfirmar.hidden = false;
    }
    return;
  }

  const usuario = { nombre, correo, contrasena, rol: "Estudiante" };
  crearUsuario(usuario);
  guardarDatos("stacklibris_sesion_actual", { nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol });

  const destino = leerDatos("stacklibris_redireccion", null);
  localStorage.removeItem("stacklibris_redireccion");
  location.href = destino ? `../../${destino}` : "../estudiante/inicio.html";
};

const iniciarSesion = (e) => {
  e.preventDefault();

  const correo = document.querySelector("#login-email").value.trim().toLowerCase();
  const contrasena = document.querySelector("#login-password").value;
  const errorLogin = document.querySelector("#error-login");

  const usuario = obtenerUsuarios().find((u) => u.correo === correo && u.contrasena === contrasena);

  if (!usuario) {
    if (errorLogin) {
      errorLogin.textContent = "ⓘ Correo o contraseña incorrectos.";
      errorLogin.hidden = false;
    }
    return;
  }

  guardarDatos("stacklibris_sesion_actual", { nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol });

  const destino = leerDatos("stacklibris_redireccion", null);
  localStorage.removeItem("stacklibris_redireccion");
  location.href = destino ? `../../${destino}` : "../estudiante/inicio.html";
};

const mostrarUsuarioSidebar = () => {
  const sesion = leerDatos("stacklibris_sesion_actual", null);
  if (!sesion) return;

  if (nombreUsuarioSidebar) nombreUsuarioSidebar.textContent = sesion.nombre;
  if (avatarUsuarioSidebar) avatarUsuarioSidebar.textContent = obtenerIniciales(sesion.nombre);
};


// ===== Eventos =====
obtenerUsuarios(); // al cargar, deja el usuario por defecto en localStorage

if (enlacesProtegidos.length > 0) {
  enlacesProtegidos.forEach((enlace) => enlace.addEventListener("click", protegerEnlaceLanding));
  actualizarNavbarLanding();
}

if (formRegistro) {
  formRegistro.addEventListener("submit", registrarUsuario);
}

if (formLogin) {
  formLogin.addEventListener("submit", iniciarSesion);
}

if (nombreUsuarioSidebar) {
  mostrarUsuarioSidebar();
}