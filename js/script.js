// ======================================
// CAFÉ AROMA - JavaScript
// ======================================

// ==========================
// MENÚ RESPONSIVO
// ==========================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ==========================
// CERRAR MENÚ AL DAR CLIC
// ==========================

const enlaces = document.querySelectorAll(".nav-list a");

enlaces.forEach(enlace => {

    enlace.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});

// ==========================
// MENÚ ACTIVO
// ==========================

enlaces.forEach(enlace => {

    enlace.addEventListener("click", function () {

        enlaces.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});

// ==========================
// DESPLAZAMIENTO SUAVE
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(ancla => {

    ancla.addEventListener("click", function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        destino.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// ==========================
// VALIDACIÓN DEL FORMULARIO
// ==========================

const formulario = document.getElementById("form-contacto");

if (formulario) {

    formulario.addEventListener("submit", function (e) {

        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("correo").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();

        if (nombre === "" || correo === "" || mensaje === "") {

            alert("Todos los campos son obligatorios.");

            return;

        }

        alert("✅ Mensaje enviado correctamente.");

        formulario.reset();

    });

}

// ==========================
// HEADER CON SOMBRA
// ==========================

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 4px 12px rgba(0,0,0,.2)";

    } else {

        header.style.boxShadow = "0 2px 8px rgba(0,0,0,.1)";

    }

});

// ==========================
// BOTÓN VER MENÚ
// ==========================

const boton = document.querySelector(".btn");

if (boton) {

    boton.addEventListener("mouseenter", () => {

        boton.style.transform = "scale(1.05)";

    });

    boton.addEventListener("mouseleave", () => {

        boton.style.transform = "scale(1)";

    });

}

// ==========================
// EFECTO DE APARICIÓN
// ==========================

const secciones = document.querySelectorAll("section");

const mostrarSeccion = () => {

    const alturaPantalla = window.innerHeight;

    secciones.forEach(seccion => {

        const posicion = seccion.getBoundingClientRect().top;

        if (posicion < alturaPantalla - 120) {

            seccion.style.opacity = "1";
            seccion.style.transform = "translateY(0)";

        }

    });

};

secciones.forEach(seccion => {

    seccion.style.opacity = "0";
    seccion.style.transform = "translateY(50px)";
    seccion.style.transition = ".8s";

});

window.addEventListener("scroll", mostrarSeccion);

mostrarSeccion();
