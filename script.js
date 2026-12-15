const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('nav');
const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let particles = [], width = 0, height = 0, frame;
let motionPaused = reduced.matches;
const motionButton = document.querySelector('#motion-toggle');
function resizeParticles() {
  const rect = canvas.getBoundingClientRect();
  width = rect.width; height = rect.height;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio; canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  particles = Array.from({length: Math.min(220, Math.floor(width * height / 3400))}, () => ({x:Math.random()*width,y:Math.random()*height,r:.7+Math.random()*1.6,v:.4+Math.random()*.8}));
}
function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  for (const p of particles) {
    ctx.beginPath(); ctx.fillStyle = 'rgba(240,190,209,.6)';
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fill();
    if (!motionPaused && !document.hidden) {p.y -= p.v * .5; if(p.y < -3) p.y = height + 3;}
  }
  if (!motionPaused && !document.hidden) frame = requestAnimationFrame(drawParticles);
}
function resetParticles(){ cancelAnimationFrame(frame); resizeParticles(); drawParticles(); }
window.addEventListener('resize', resetParticles);
function updateMotion(){
  document.body.classList.toggle('motion-paused',motionPaused);
  document.body.classList.toggle('motion-enabled',!motionPaused);
  motionButton.setAttribute('aria-pressed',String(motionPaused));
  motionButton.textContent=document.documentElement.lang==='en'?(motionPaused?'Resume motion':'Pause motion'):(motionPaused?'Activar movimiento':'Pausar movimiento');
}
motionButton.addEventListener('click',()=>{motionPaused=!motionPaused;updateMotion();cancelAnimationFrame(frame);drawParticles()});
reduced.addEventListener('change',()=>{motionPaused=reduced.matches;updateMotion();resetParticles()});
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(frame);drawParticles()});
resetParticles();
const navLinks = [...document.querySelectorAll('#menu a')];
const sections = [document.querySelector('.hero'), ...['sobre-mi', 'proyectos', 'contacto'].map(id => document.getElementById(id))];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.hash === '#' + (entry.target.id || 'inicio')));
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
  const en=document.documentElement.lang==='en';
  const data=new FormData(form);
  const brief=`VÉRTICE STUDIO — ${en?'Project brief':'Borrador del proyecto'}\n\n${en?'Name':'Nombre'}: ${data.get('nombre')}\n${en?'Email':'Correo'}: ${data.get('correo')}\n\n${en?'Project idea':'Idea del proyecto'}\n${data.get('mensaje')}\n`;
  const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;link.download='vertice-project-brief.txt';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status.textContent=en?'Your brief is ready. Check your downloads; no message was sent.':'Tu borrador está listo. Revisa tus descargas; no se envió ningún mensaje.';
});

const translations = {
  'Diseño, desarrollo y presencia digital.':'Design, development & digital presence.',
  'Explora los servicios':'Explore our services','De la idea a la web.':'From idea to online.','Trabajo seleccionado.':'Selected work.',
  'Tu próximo proyecto':'Your next project','Descargar borrador':'Download your brief',
  'Prepara tu idea. Este borrador se descarga en tu dispositivo; no se envía.':'Shape your idea. Download a brief to your device; this form does not send a message.',
  'Cada gran página comienza con una buena idea. Prepara la tuya mientras habilitamos nuestros canales de contacto.':'Every great website starts with a good idea. Shape yours while we set up our contact channels.',
  'Saltar al contenido':'Skip to content','Inicio':'Home','Sobre mí':'About','Proyectos':'Projects','Contacto':'Contact','Servicios':'Services','Productos':'Products',
  'Hola, somos Vértice.':'Hello, we are Vértice.','Creo sitios web':'We create websites','que se sienten':'that feel','hechos para ti.':'made for you.',
  'Creamos páginas web para dar presencia a tu negocio y te acompañamos con el seguimiento de su visibilidad en buscadores.':'We create websites that give your business a place online and help you monitor its search visibility.',
  'Ver mis trabajos':'View our work','DESLIZA PARA CONOCER MÁS':'SCROLL TO EXPLORE',
  'Diseño páginas que se ven bien y funcionan':'We create websites that look great and work','en cualquier dispositivo.':'on every device.',
  'Trabajo desde la primera idea hasta una página lista para compartir. Cada proyecto busca explicar lo importante con orden, personalidad y una experiencia cómoda desde computadora o celular.':'From the first idea to launch, we create clear, distinctive websites that are easy to use on any screen.',
  'Diseño y desarrollo web':'Web design & development','Tiendas y catálogos':'Stores & catalogs','Adaptación móvil':'Mobile-friendly design','Seguimiento SEO':'SEO monitoring','Mantenimiento web':'Website maintenance',
  'PROYECTO 01':'PROJECT 01','NUTRICIÓN CON UNA MIRADA CERCANA':'NUTRITION WITH A PERSONAL TOUCH','Tu bienestar,':'Your wellbeing,','más cerca de ti.':'closer to you.','Hábitos posibles, información clara y acompañamiento profesional.':'Practical habits, clear information and professional guidance.','NUTRICIÓN & BIENESTAR':'NUTRITION & WELLBEING',
  'Sitio de nutrición y bienestar de la Lic. Viannette Lima. Reúne orientación nutricional, charlas, contenidos de bienestar y un catálogo de productos en una experiencia cálida y fácil de explorar.':'A nutrition and wellness website for Viannette Lima, bringing together guidance, talks, articles and a product catalog in a welcoming experience.',
  'Sitio web · Catálogo · Blog · Diseño responsive':'Website · Catalog · Blog · Responsive design','Ver proyecto':'View project','Crear algo así':'Start a project','PRÓXIMO PROYECTO':'NEXT PROJECT','Tu idea puede estar aquí.':'Your idea could be next.','Una página para mostrar tu negocio, tus servicios o tus productos con una identidad propia.':'A website that gives your business, services or products their own identity.','Hablemos de tu proyecto':'Let’s talk about your project',
  '¿Tienes una idea?':'Have an idea?','Hagámosla visible.':'Let’s bring it to life.','Cuéntame qué necesitas construir. Dejaremos este contacto listo con tus datos reales en el siguiente ajuste.':'Tell us what you would like to build. Contact options are coming soon.',
  'Nombre':'Name','Correo':'Email','Cuéntame de tu idea':'Tell us about your idea','Preparar mensaje':'Prepare message','Diseño y desarrollo web · Panamá':'Web design & development · Panama','Volver arriba ↑':'Back to top ↑'
};
const textNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement.closest('script,style,#language-toggle,#motion-toggle')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
while(walker.nextNode()){const node=walker.currentNode;const key=node.textContent.trim();if(translations[key]) textNodes.push({node,spanish:node.textContent,english:node.textContent.replace(key,translations[key])});}
const languageButton=document.querySelector('#language-toggle');
function setLanguage(language){
 document.documentElement.lang=language;
 document.title=language==='en'?'Vértice Studio — Web development':'Vértice Studio — Desarrollo web';
 document.querySelector('#menu').setAttribute('aria-label',language==='en'?'Main navigation':'Navegación principal');
 document.querySelector('.skills-list').setAttribute('aria-label',language==='en'?'Services':'Servicios');
 document.querySelector('.tech-icons').setAttribute('aria-label',language==='en'?'Web technologies':'Tecnologías web');
 document.querySelector('.project-preview').setAttribute('aria-label',language==='en'?'Nutrivia project preview':'Vista previa de Nutrivia');
 for(const item of textNodes)item.node.textContent=language==='en'?item.english:item.spanish;
 languageButton.textContent=language==='en'?'ES':'EN';
 languageButton.setAttribute('aria-label',language==='en'?'Cambiar a español':'Switch to English');
 document.querySelector('[name="nombre"]').placeholder=language==='en'?'Your name':'Tu nombre';
 document.querySelector('[name="mensaje"]').placeholder=language==='en'?'I need a website for…':'Quiero una página para…';
 document.querySelector('[name="correo"]').placeholder=language==='en'?'you@example.com':'tu@correo.com';
 document.querySelector('.header .brand').setAttribute('aria-label',language==='en'?'Vértice Studio, home':'Vértice Studio, inicio');
 updateMotion();
 status.textContent='';
}
languageButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='en'?'es':'en'));
setLanguage('en');

const revealTargets=document.querySelectorAll('.about-content,.tech-icons,.project,.contact-layout');
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}}),{threshold:.08});
revealTargets.forEach(el=>{el.classList.add('reveal');revealObserver.observe(el)});
