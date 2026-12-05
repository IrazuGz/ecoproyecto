
let usuario = JSON.parse(sessionStorage.getItem("usuarioActivo"));

if (!usuario || usuario.rol !== "ciudadano") {
    window.location.href = "login.html";
} else {
    document.getElementById("bienvenida").textContent =
        "Hola, " + usuario.nombre + ". Ya puedes utilizar tu cuenta.";
}

document.getElementById("cerrarSesion").addEventListener("click", function(e) {
    e.preventDefault();
    sessionStorage.removeItem("usuarioActivo");
    window.location.href = "index.html";
});
