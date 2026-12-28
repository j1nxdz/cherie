const btnIzq = document.getElementById("btn-izq");
const btnDer = document.getElementById("btn-der");
const modalRecuerdo = document.getElementById("modal-recuerdo");
const modalCarta = document.getElementById("modal-carta");

function abrirModal(modal) {
  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarModal(modal) {
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
}

// Abrir cada ventana
btnIzq.addEventListener("click", () => abrirModal(modalRecuerdo));
btnDer.addEventListener("click", () => abrirModal(modalCarta));

// Cerrar con la '×'
document.querySelectorAll("[data-cerrar]").forEach((boton) => {
  boton.addEventListener("click", () => {
    cerrarModal(boton.closest(".modal"));
  });
});

// Cerrar haciendo clic fuera de la caja
[modalRecuerdo, modalCarta].forEach((modal) => {
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) cerrarModal(modal);
  });
});

// Cerrar con la tecla Escape
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    cerrarModal(modalRecuerdo);
    cerrarModal(modalCarta);
  }
});

// Lógica de los botones Sí / No
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const mensajeFinal = document.getElementById("mensaje-final");

btnSi.addEventListener("click", () => {
  mensajeFinal.textContent = "No sabes lo feliz que me hace saber eso. 💛";
  lanzarCorazones();
});

// Si prefieres que el 'No' NO se mueva, borra estas 3 líneas del 'transform'
const frasesNo = [
  "¿Seguro? Piénsalo un segundo…",
  "Ese botón no funciona bien.",
  "Mejor intenta con el otro.",
];
let intentos = 0;

btnNo.addEventListener("click", () => {
  mensajeFinal.textContent = frasesNo[intentos % frasesNo.length];
  intentos++;
  const x = Math.random() * 120 - 60;
  const y = Math.random() * 50 - 25;
  btnNo.style.transform = `translate(${x}px, ${y}px)`;
});

function lanzarCorazones() {
  for (let i = 0; i < 18; i++) {
    const corazon = document.createElement("span");
    corazon.className = "corazon";
    corazon.textContent = i % 2 === 0 ? "💛" : "🤍";
    corazon.style.left = `${Math.random() * 100}vw`;
    corazon.style.animationDelay = `${Math.random() * 0.6}s`;
    document.body.appendChild(corazon);
    setTimeout(() => corazon.remove(), 3200);
  }
}