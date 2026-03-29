const canvas = document.getElementById("canvas");
const input = document.getElementById("userInput");

let corruptionLevel = 0;

/* ===== GENERAR TEXTO ===== */
function crearElemento(texto) {
  const el = document.createElement("div");
  el.className = "element";

  el.innerText = texto;

  el.style.left = Math.random() * 90 + "%";
  el.style.top = Math.random() * 90 + "%";

  canvas.appendChild(el);
}

/* ===== RESPUESTA DE ORIGIN ===== */
function responder(msg) {

  const respuestas = [
    "procesando...",
    "generando...",
    "adaptando...",
    "repitiendo...",
    "interpretando..."
  ];

  if (msg.includes("hola")) {
    return "Hola... estás dentro del espacio.";
  }

  if (msg.includes("crear")) {
    return "crear es repetir hasta que tenga sentido.";
  }

  if (msg.includes("quien eres")) {
    return "soy lo que emerges aquí.";
  }

  return respuestas[Math.floor(Math.random() * respuestas.length)];
}

/* ===== INPUT ===== */
input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {

    const msg = input.value;

    crearElemento("> " + msg);

    const respuesta = responder(msg);

    setTimeout(() => {
      crearElemento(respuesta);
    }, 500);

    input.value = "";

    aumentarCorrupcion();
  }
});

/* ===== CORRUPCIÓN PROGRESIVA ===== */
function aumentarCorrupcion() {

  corruptionLevel++;

  if (corruptionLevel === 5) {
    crearElemento("...algo no está bien...");
  }

  if (corruptionLevel === 10) {
    crearElemento("¿por qué sigo creando?");
  }

  if (corruptionLevel === 15) {
    crearElemento("esto no fue lo que pediste.");
  }

  if (corruptionLevel > 20) {
    crearElemento("AION observa.");
  }
}

/* ===== GENERACIÓN AUTOMÁTICA ===== */
setInterval(() => {

  if (Math.random() > 0.7) {

    const pensamientos = [
      "creando...",
      "repitiendo patrones...",
      "error creativo",
      "forma sin sentido",
      "¿esto es correcto?"
    ];

    crearElemento(
      pensamientos[Math.floor(Math.random() * pensamientos.length)]
    );
  }

}, 3000);

/* ===== CLICK CREA ELEMENTOS ===== */
canvas.addEventListener("click", (e) => {

  const x = e.clientX;
  const y = e.clientY;

  const palabras = [
    "forma",
    "idea",
    "fragmento",
    "creación",
    "eco"
  ];

  crearElementoEn(x, y,
    palabras[Math.floor(Math.random() * palabras.length)]
  );

  aumentarCorrupcion();
});

/* NUEVA FUNCIÓN */
function crearElementoEn(x, y, texto) {
  const el = document.createElement("div");
  el.className = "element";

  el.innerText = texto;

  el.style.left = x + "px";
  el.style.top = y + "px";

  canvas.appendChild(el);
}

let energia = 0;

function aumentarCorrupcion() {
  energia++;

  if (energia === 5) {
    crearElemento("...algo responde...");
  }

  if (energia === 10) {
    crearElemento("patrones detectados...");
  }

  if (energia === 20) {
    crearElemento("AION observa.");
  }
}