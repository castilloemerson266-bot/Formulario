const btnRegistro = document.getElementById("btnRegistro");
const btnConsulta = document.getElementById("btnConsulta");
const btnMenu = document.getElementById("btnMenu");

if (btnRegistro) {
    btnRegistro.addEventListener("click", function () {
        window.location.href = "registro.html";
    });
}

if (btnConsulta) {
    btnConsulta.addEventListener("click", function () {
        window.location.href = "consulta.html";
    });
}

if (btnMenu) {
    btnMenu.addEventListener("click", function () {
        window.location.href = "index.html";
    });
}