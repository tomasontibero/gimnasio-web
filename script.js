// Menú hamburguesa para celulares
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Cerrar menú al tocar un enlace en celular
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Autocompletar el plan elegido en el formulario y bajar a Contacto
function seleccionarPlan(nombrePlan) {
  const inputPlan = document.getElementById('planElegido');
  inputPlan.value = `Plan ${nombrePlan}`;
  document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' });
}

// Manejo del envío del formulario
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  formMessage.textContent = `¡Gracias ${nombre}! Recibimos tu consulta y te vamos a contactar pronto.`;
  contactForm.reset();
});