const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('nav');
const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let particles = [], width = 0, height = 0, frame;
function resizeParticles() {
  const rect = canvas.getBoundingClientRect();
  width = rect.width; height = rect.height;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio; canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({length: Math.min(130, Math.floor(width * height / 6500))}, () => ({x:Math.random()*width,y:Math.random()*height,r:.5+Math.random()*1.4,v:.1+Math.random()*.3}));
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  const dark = matchMedia('(max-width: 720px)').matches;
  for (const p of particles) {
    ctx.beginPath(); ctx.fillStyle = dark ? 'rgba(255,255,255,.7)' : 'rgba(77,57,137,.38)';
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    if (!reduced.matches) {p.y -= p.v; if(p.y < -3) p.y = height + 3;}
  }
  if (!reduced.matches) frame = requestAnimationFrame(drawParticles);
}
function resetParticles(){ cancelAnimationFrame(frame); resizeParticles(); drawParticles(); }
window.addEventListener('resize', resetParticles);
reduced.addEventListener('change', resetParticles);
resetParticles();
const navLinks = [...document.querySelectorAll('#menu a')];
const sections = ['inicio', 'sobre-mi', 'proyectos', 'contacto'].map(id => document.getElementById(id));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
  });
}, {rootMargin:'-20% 0px -65% 0px'});
sections.forEach(section => observer.observe(section));
menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menu.classList.toggle('open', !expanded);
});
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const form = document.querySelector('#contact-form');
const status = document.querySelector('.form-status');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  status.textContent = 'Mensaje preparado. En el próximo ajuste conectaremos este formulario a tu correo o WhatsApp.';
});
