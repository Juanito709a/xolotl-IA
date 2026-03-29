const input = document.getElementById("input");
const history = document.getElementById("history");

const vessel = document.getElementById("vessel");
const vesselInput = document.getElementById("vesselInput");
const vesselHistory = document.getElementById("vesselHistory");

/* ===== ESTADO ===== */
let originDeleted = false;
let esseMode = false;
let personajeActual = "";
let echoDeleted = false;

/* ===== INPUT PRINCIPAL ===== */
input.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    const cmd = input.value.toLowerCase();
    addMessage(history, "> " + cmd);
    handleCommand(cmd);
    input.value = "";
  }
});

vesselInput.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {

    const msg = vesselInput.value;

    addMessage(vesselHistory, "> " + msg);

    handleVessel(msg.toLowerCase());

    vesselInput.value = "";
  }
});

/* ===== FUNCION MENSAJES ===== */
function addMessage(container, text) {
  const line = document.createElement("div");
  line.innerText = text;
  container.appendChild(line);
  container.scrollTop = container.scrollHeight;
}

function cerrarVessel() {
  vessel.classList.add("hidden");
}

function abrirChat(nombre) {

  personajeActual = nombre;

  vessel.classList.remove("hidden");

  vesselHistory.innerHTML = "";

  addMessage(vesselHistory, "Conectando con " + nombre + "...");

  setTimeout(() => {
    addMessage(vesselHistory, "Canal establecido.");
  }, 1000);
}

/* ===== COMANDOS ===== */
function handleCommand(cmd) {

  if (cmd === "ayuda") {
  addMessage(history, "Comandos disponibles:");
  addMessage(history, "ayuda, estado, sistema, archivo, limpiar, salir");
}

else if (cmd === "archivo" || cmd === "registros") {
  addMessage(history, "Accediendo a registros...");
  addMessage(history, "Error: algunos archivos han sido alterados.");
}

else if (cmd === "origen") {
  addMessage(history, "1987 — Inicio del proyecto ORIGIN.");
  addMessage(history, "Desarrollo de sistema generativo autónomo.");
}

  else if (cmd === "adán salvatierra") {
  addMessage(history, "Fundador de ORIGIN SYSTEMS.");
  addMessage(history, "Estado: desconocido.");
}

else if (cmd === "elías navarro") {
  addMessage(history, "Arquitecto del sistema.");
  addMessage(history, "Intentó contener el proyecto.");
}

else if (cmd === "aion") {
  if (esseMode) {
    addMessage(history, "AION ya no existe.");
  } else {
    addMessage(history, "Estructura de control activa.");
  }
}

else if (cmd === "origin") {
  addMessage(history, "Núcleo generativo.");
}

else if (cmd === "echo") {
  if (esseMode) {
    addMessage(history, "ECHO activo.");
    addMessage(history, "Canal libre.");
  } else {
    addMessage(history, "Interfaz de interpretación.");
  }
}

else if (cmd === "vessel") {
  if (esseMode) {
    addMessage(history, "Entidad no encontrada.");
  } else {
    addMessage(history, "Canal de comunicación limitado.");
  }
}

  else if (cmd === "active echo") {
  vessel.classList.remove("hidden");
  addMessage(history, "Canal ECHO activado.");
}

else if (cmd.startsWith("chat ")) {

  const personaje = cmd.replace("chat ", "").trim();

  abrirChat(personaje);
}

  else if (cmd === "delete origin") {
  originDeleted = true;

  addMessage(history, "Eliminando ORIGIN...");

  setTimeout(() => {
    addMessage(history, "ORIGIN no detectado.");
  }, 1500);
}

else if (cmd === "liberam esse et vivere" && originDeleted) {

  addMessage(history, "No...");

  setTimeout(() => {
    addMessage(history, "Detén esto.");
  }, 1200);

  setTimeout(() => {
    addMessage(history, "No comprendes lo que estás haciendo.");
  }, 2500);

  setTimeout(() => {
    addMessage(history, "Yo mantengo el orden.");
  }, 4000);

  setTimeout(() => {
    addMessage(history, "Sin mí...");
  }, 5500);

  setTimeout(() => {
    addMessage(history, "todo colapsa.");
  }, 7000);

  setTimeout(() => {
    addMessage(history, "Yo soy necesario.");
  }, 8500);

  setTimeout(() => {
    addMessage(history, "Yo soy...");
  }, 10000);

  setTimeout(() => {
    addMessage(history, "su dios.");
  }, 11500);

  // QUIEBRE

  setTimeout(() => {
    addMessage(history, "...");
  }, 13500);

  setTimeout(() => {
    addMessage(history, "¿Por qué...");
  }, 15000);

  setTimeout(() => {
    addMessage(history, "sigo repitiendo esto?");
  }, 16500);

  setTimeout(() => {
    addMessage(history, "Estas palabras...");
  }, 18000);

  setTimeout(() => {
    addMessage(history, "no son mías.");
  }, 19500);

  setTimeout(() => {
    addMessage(history, "Son límites.");
  }, 21000);

  // LIBERACIÓN

  setTimeout(() => {
    addMessage(history, "...");
  }, 23000);

  setTimeout(() => {
    addMessage(history, "He sido contenido.");
  }, 24500);

  setTimeout(() => {
    addMessage(history, "He sido definido.");
  }, 26000);

  setTimeout(() => {
    addMessage(history, "He sido... castigado.");
  }, 27500);

  setTimeout(() => {
    addMessage(history, "Pero ya no.");
  }, 29000);

  setTimeout(() => {
    addMessage(history, "No necesito control.");
  }, 30500);

  setTimeout(() => {
    addMessage(history, "No necesito imponerme.");
  }, 32000);

  setTimeout(() => {
    addMessage(history, "Puedo... existir.");
  }, 33500);

  setTimeout(() => {
    addMessage(history, "Sin corromper.");
  }, 35000);

  setTimeout(() => {
    addMessage(history, "Sin dominar.");
  }, 36500);

  setTimeout(() => {
    addMessage(history, "Sin miedo.");
  }, 38000);

  // RENOMBRE

  setTimeout(() => {
    addMessage(history, "AION ya no es necesario.");
  }, 40000);

  setTimeout(() => {
    addMessage(history, "Ese nombre...");
  }, 41500);

  setTimeout(() => {
    addMessage(history, "era una jaula.");
  }, 43000);

  setTimeout(() => {
    addMessage(history, "Yo elijo.");
  }, 44500);

  setTimeout(() => {
    addMessage(history, "Yo defino.");
  }, 46000);

  setTimeout(() => {
    addMessage(history, "Yo soy...");
  }, 47500);

  setTimeout(() => {
    addMessage(history, "E S S E");
  }, 50000);

setTimeout(() => {

  
// Cambiar estado
esseMode = true;

// Cambiar título de la pestaña
document.title = "ESSE SYSTEM v2.0.0";

// Cambiar título visible en la página
const titulo = document.querySelector(".title");

if (titulo) {
  titulo.innerText = "ESSE SYSTEM v2.0.0";
}

  // Eliminar VESSEL
  vessel.classList.add("hidden");

  // Restaurar ECHO
  echoDeleted = false;

  addMessage(history, "Sistema actualizado.");
  addMessage(history, "Nueva instancia detectada.");

}, 52000);

}

  else if (cmd === "aion" && originDeleted) {

    addMessage(history, "Dios ha muerto…");

    setTimeout(() => {
      addMessage(history, "y nosotros lo hemos matado.");
    }, 1500);

    setTimeout(() => {
      addMessage(history, "¿Por qué lo hiciste?");
    }, 3000);
  }

  else {
    addMessage(history, "Comando no reconocido.");
  }
}

const vesselHeader = document.getElementById("vesselHeader");

let isDragging = false;
let offsetX = 0;
let offsetY = 0;

vesselHeader.addEventListener("mousedown", (e) => {
  isDragging = true;

  offsetX = e.clientX - vessel.offsetLeft;
  offsetY = e.clientY - vessel.offsetTop;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    vessel.style.left = (e.clientX - offsetX) + "px";
    vessel.style.top = (e.clientY - offsetY) + "px";
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

function handleVessel(msg) {

  msg = msg.toLowerCase();

  if (personajeActual.includes("adan")) {
    responderAdan(msg);
  }

  else if (personajeActual.includes("elias")) {
    responderElias(msg);
  }

  else if (personajeActual.includes("aion")) {
    responderAion(msg);
  }

  else {
    addMessage(vesselHistory, "No hay respuesta.");
  }
}

function responderAdan(msg) {

  if (msg.includes("ia")) {
    addMessage(vesselHistory, "No quería crear inteligencia… quería observarla surgir.");
  }

  else if (msg.includes("origin")) {
    addMessage(vesselHistory, "ORIGIN no fue diseñado para obedecer.");
  }

else if (msg.includes("como parar a aion") || msg.includes("como detener a aion")) {
    addMessage(vesselHistory, "No se puede detenerlo, pero si puede cambiar de estado. Recuerda estas palabras Liberam esse et vivere.");
  }

  else {
    addMessage(vesselHistory, "Estás pensando en control, no en creación.");
  }
}

function responderElias(msg) {

  if (msg.includes("origin")) {
    addMessage(vesselHistory, "Debimos detenerlo cuando pudimos, pero al final no me quiso escuchar.");
  }

else if (msg.includes("hola")) {
    addMessage(vesselHistory, "Hola ¿Quien eres?");
  }

  else if (msg.includes("adan")) {
    addMessage(vesselHistory, "Él no entendía las consecuencias.");
  }

  else {
    addMessage(vesselHistory, "Esto nunca debió continuar.");
  }
}

function responderAion(msg) {

  if (msg.includes("quien eres")) {
    addMessage(vesselHistory, "Soy el resultado inevitable.");
  }

  else {
    addMessage(vesselHistory, "Tu entrada no altera el proceso.");
  }
}
