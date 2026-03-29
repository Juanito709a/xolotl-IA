/* ===== ACCESO AL SISTEMA ===== */
function acceder() {
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "system.html";
  }, 500);
}

/* ===== ANIMACIÓN DE ENTRADA ===== */
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});


/* ===== EFECTO SCROLL (aparición suave) ===== */
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
});

sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "0.6s";
  observer.observe(section);
});


/* ===== MENSAJE OCULTO (AION) ===== */
setTimeout(() => {
  console.log("AION.core initialized");
}, 3000);


/* ===== DETECCIÓN DE REGRESO ===== */
if (localStorage.getItem("visitedSystem")) {
  
  const heroText = document.querySelector(".hero p");

  if (heroText) {
    heroText.innerText = "El sistema ya no es el mismo.";
  }
}


/* ===== MARCAR QUE ENTRÓ AL SISTEMA ===== */
function marcarVisita() {
  localStorage.setItem("visitedSystem", "true");
}