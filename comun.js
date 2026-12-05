// ====== Constantes ======
const RUTAS_POR_ROL = {
    ciudadano: "dashboard.html",
    personal: "ambiental.html",
    admin: "admin.html",
    analista: "analista.html"
};

const NOMBRES_ROL = {
    ciudadano: "Ciudadano",
    personal: "Personal de atención ambiental",
    admin: "Administrador",
    analista: "Supervisor / Analista"
};

const ESTADOS = ["Pendiente", "En proceso", "Atendido"];

// ====== Sesión ======
function obtenerSesion() {
    return JSON.parse(sessionStorage.getItem("usuarioActivo"));
}

function protegerPagina(rol) {
    let usuario = obtenerSesion();
    if (!usuario || usuario.rol !== rol) {
        window.location.href = "login.html";
        return null;
    }
    return usuario;
}

function activarCerrarSesion() {
    let boton = document.getElementById("cerrarSesion");
    if (boton) {
        boton.addEventListener("click", function (e) {
            e.preventDefault();
            sessionStorage.removeItem("usuarioActivo");
            window.location.href = "index.html";
        });
    }
}

// ====== Datos (LocalStorage) ======
function obtenerReportes() {
    return JSON.parse(localStorage.getItem("reportes")) || [];
}

function guardarReportes(lista) {
    localStorage.setItem("reportes", JSON.stringify(lista));
}

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem("usuarios")) || [];
}

function guardarUsuarios(lista) {
    localStorage.setItem("usuarios", JSON.stringify(lista));
}

function obtenerCategorias() {
    return JSON.parse(localStorage.getItem("categorias")) ||
        ["Basura", "Desperdicio de agua", "Contaminación", "Otro"];
}

function guardarCategorias(lista) {
    localStorage.setItem("categorias", JSON.stringify(lista));
}

function nombreDeUsuario(correo) {
    let u = obtenerUsuarios().find(x => x.correo === correo);
    return u ? u.nombre : (correo || "—");
}

// Cambia el estado de un reporte y deja registro en su historial
function aplicarEstado(reporte, nuevoEstado, autor, texto) {
    let anterior = reporte.estado || "Pendiente";

    if (!reporte.acciones) {
        reporte.acciones = [];
    }

    if (nuevoEstado !== anterior || texto) {
        reporte.acciones.push({
            fecha: Date.now(),
            autor: autor,
            estado: nuevoEstado,
            texto: texto || ("Estado actualizado de " + anterior + " a " + nuevoEstado)
        });
    }

    reporte.estado = nuevoEstado;

    if (nuevoEstado === "Atendido") {
        if (!reporte.fechaAtencion) {
            reporte.fechaAtencion = Date.now();
        }
    } else {
        delete reporte.fechaAtencion;
    }
}

// ====== Mapa ======
function colorPrioridad(prioridad) {
    if (prioridad === "Urgente") return "#dc2626";
    if (prioridad === "Media") return "#eab308";
    return "#16a34a";
}

function crearMapa(idContenedor) {
    let mapa = L.map(idContenedor).setView([21.1221, -101.68], 12);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(mapa);

    return mapa;
}

// ====== Helpers de interfaz (todo con textContent) ======
function celda(texto) {
    let td = document.createElement("td");
    td.textContent = texto;
    return td;
}

function crearBadge(texto, clase) {
    let span = document.createElement("span");
    span.className = "badge " + clase;
    span.textContent = texto;
    return span;
}

function badgePrioridad(prioridad) {
    let clase = "b-verde";
    if (prioridad === "Media") clase = "b-amarillo";
    if (prioridad === "Urgente") clase = "b-rojo";
    return crearBadge(prioridad || "Sin prioridad", clase);
}

function badgeEstado(estado) {
    let clase = "b-gris";
    if (estado === "En proceso") clase = "b-azul";
    if (estado === "Atendido") clase = "b-verde";
    return crearBadge(estado || "Pendiente", clase);
}

function celdaConElemento(elemento) {
    let td = document.createElement("td");
    td.appendChild(elemento);
    return td;
}

function crearBoton(texto, clases, accion) {
    let boton = document.createElement("button");
    boton.type = "button";
    boton.className = clases;
    boton.textContent = texto;
    boton.addEventListener("click", accion);
    return boton;
}

function llenarSelect(select, opciones, valorActual) {
    select.innerHTML = "";
    opciones.forEach(op => {
        let o = document.createElement("option");
        o.value = op.valor;
        o.textContent = op.texto;
        select.appendChild(o);
    });
    select.value = valorActual;
}

function formatearFecha(marcaTiempo) {
    return new Date(marcaTiempo).toLocaleString("es-MX", {
        dateStyle: "short",
        timeStyle: "short"
    });
}