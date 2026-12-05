// Usuarios de prueba para los roles que no se pueden crear desde el registro.
// Se agregan solo si todavía no existen.
const usuariosDemo = [
    { nombre: "Administrador EcoReport", correo: "admin@ecoreport.com", password: "admin123", rol: "admin", activo: true },
    { nombre: "Personal Ambiental", correo: "personal@ecoreport.com", password: "personal123", rol: "personal", activo: true },
    { nombre: "Analista Ambiental", correo: "analista@ecoreport.com", password: "analista123", rol: "analista", activo: true }
];

const rutasPorRol = {
    ciudadano: "dashboard.html",
    personal: "ambiental.html",
    admin: "admin.html",
    analista: "analista.html"
};

function sembrarUsuariosDemo() {
    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    let huboCambios = false;

    usuariosDemo.forEach(function (demo) {
        let existe = usuarios.find(u => u.correo === demo.correo);
        if (!existe) {
            usuarios.push(demo);
            huboCambios = true;
        }
    });

    if (huboCambios) {
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
    }
}

sembrarUsuariosDemo();

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let correo = document.getElementById("correo").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    let usuario = usuarios.find(u =>
        u.correo === correo &&
        u.password === password
    );

    if (!usuario) {
        alert("Correo o contraseña incorrectos");
        return;
    }

    if (usuario.activo === false) {
        alert("Tu cuenta está desactivada. Contacta al administrador.");
        return;
    }

    sessionStorage.setItem("usuarioActivo", JSON.stringify({
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
    }));

    window.location.href = rutasPorRol[usuario.rol] || "dashboard.html";
});