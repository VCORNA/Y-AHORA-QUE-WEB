const botones = document.querySelectorAll("[data-ayuda]");
const resultado = document.querySelector("#resultado");
const titulo = document.querySelector("#titulo-ayuda");
const texto = document.querySelector("#texto-ayuda");
const volver = document.querySelector("#volver");

const ayudas = {
    mensaje: {
        titulo: "Has recibido un mensaje extraño",
        texto: "No pulses sus enlaces ni respondas todavía. Comprueba el mensaje con la organización que supuestamente te lo ha enviado, usando su web o teléfono oficial."
    },
    estafa: {
        titulo: "Vamos a ayudarte a actuar",
        texto: "Si has enviado dinero o compartido datos bancarios, contacta cuanto antes con tu banco usando su aplicación oficial, el número de tu tarjeta o su web oficial. No uses los teléfonos incluidos en el mensaje sospechoso."
    },
    cuenta: {
        titulo: "Vamos a recuperar tu cuenta",
        texto: "Entra en la aplicación o web oficial del servicio y busca la opción para recuperar la cuenta. No compartas tu contraseña ni los códigos de verificación con nadie."
    }
};

botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const ayuda = ayudas[boton.dataset.ayuda];

        titulo.textContent = ayuda.titulo;
        texto.textContent = ayuda.texto;

        botones.forEach(function (opcion) {
            opcion.hidden = true;
        });

        resultado.hidden = false;
        resultado.scrollIntoView({ behavior: "smooth" });
        volver.focus();
    });
});

volver.addEventListener("click", function () {
    resultado.hidden = true;

    botones.forEach(function (boton) {
        boton.hidden = false;
    });

    botones[0].focus();
});


/* Control del tamaño del texto */
let tamanoTexto = 20;

const botonMenor = document.querySelector("#texto-menor");
const botonMayor = document.querySelector("#texto-mayor");

function actualizarTamanoTexto() {
    document.body.style.fontSize = tamanoTexto + "px";
}

botonMenor.addEventListener("click", function () {
    if (tamanoTexto > 16) {
        tamanoTexto -= 2;
        actualizarTamanoTexto();
    }
});

botonMayor.addEventListener("click", function () {
    if (tamanoTexto < 28) {
        tamanoTexto += 2;
        actualizarTamanoTexto();
    }
});


/* Lectura de instrucciones en voz alta */
const botonLeer = document.querySelector("#leer-pagina");

botonLeer.addEventListener("click", function () {
    if (!("speechSynthesis" in window)) {
        alert("Tu navegador no permite leer el texto en voz alta.");
        return;
    }

    window.speechSynthesis.cancel();

    const textoVisible = document.querySelector("main").innerText;
    const lectura = new SpeechSynthesisUtterance(textoVisible);

    lectura.lang = "es-ES";
    lectura.rate = 0.85;

    window.speechSynthesis.speak(lectura);
});

/* Registro del Service Worker */
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./service-worker.js")
            .then((registro) => {
                console.log(
                    "Service Worker registrado correctamente:",
                    registro.scope
                );
            })
            .catch((error) => {
                console.error(
                    "Error al registrar el Service Worker:",
                    error
                );
            });
    });
}
