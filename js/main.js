// Año automático en el pie
document.getElementById('anio').textContent = new Date().getFullYear();

// Resalta en el menú la sección que se está viendo
const enlaces = [...document.querySelectorAll('.menu a')];
const secciones = enlaces.map(a => document.querySelector(a.hash));

function marcarSeccion() {
  const limite = window.innerHeight * 0.4;
  let actual = -1;
  secciones.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= limite) actual = i;
  });
  const alFinal = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
  if (alFinal) actual = enlaces.length - 1;
  enlaces.forEach((a, i) => a.classList.toggle('activo', i === actual));
}
window.addEventListener('scroll', marcarSeccion, { passive: true });
marcarSeccion();
