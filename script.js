const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('nav');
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
  const service=form.querySelector('[name="servicio"]').selectedOptions[0].textContent;
  const brief=`TRAZORA WEB STUDIO — ${en?'Project brief':'Borrador del proyecto'}\n\n${en?'Service':'Servicio'}: ${service}\n${en?'Name':'Nombre'}: ${data.get('nombre')}\n${en?'Email':'Correo'}: ${data.get('correo')}\n\n${en?'Project idea':'Idea del proyecto'}\n${data.get('mensaje')}\n`;
  const url=URL.createObjectURL(new Blob([brief],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;link.download='trazora-project-brief.txt';document.body.append(link);link.click();link.remove();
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
  'Creo sitios web':'We create websites','que se sienten':'that feel','hechos para ti.':'made for you.',
  'Diseño y desarrollo web para negocios en Panamá y más allá. Páginas adaptables, catálogos y seguimiento SEO para cuidar tu presencia digital.':'Web design and development for businesses in Panama and beyond. Responsive websites, catalogs and SEO monitoring for a thoughtful online presence.',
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
Object.assign(translations,{
 'Sitio de nutrición y bienestar de la Lic. Viannette Lima. Servicios, catálogo de productos y contenidos en español, con una identidad cálida y cercana.':'A nutrition and wellness website for Viannette Lima. Services, a product catalog and Spanish-language content with a welcoming, personal identity.',
 'Sobre el proyecto':'About the project','Tu proyecto':'Your project',
 'Encuentra lo que necesitas':'Find what you need',
 'Una página con identidad propia que explica tu negocio y guía a tus visitantes. Desde la primera idea hasta su publicación.':'A distinctive website that explains your business and guides your visitors. From the first idea to launch.',
 'Diseñemos tu web':'Let’s design your website','Catálogos y tiendas':'Catalogs & stores',
 'Productos bien presentados, navegación clara y una experiencia de compra pensada para tu negocio. El alcance se define contigo.':'Well-presented products, clear navigation and a shopping experience shaped around your business. We define the scope together.',
 'Presenta tus productos':'Showcase your products','SEO y cuidado continuo':'SEO & ongoing care',
 'Seguimiento de visibilidad, mejoras de contenido y mantenimiento para que tu página siga creciendo después del lanzamiento.':'Visibility monitoring, content improvements and maintenance to help your website evolve after launch.',
 'Mejoremos tu presencia':'Improve your presence','Explorar sitio':'Explore website',
 'El proyecto':'The project','La experiencia':'The experience',
 'Diseño y desarrollo de una web adaptable con servicios, catálogo de productos y contenidos de bienestar.':'Design and development of a responsive website with services, a product catalog and wellness content.',
 'Una identidad cálida, información organizada y acceso directo a la profesional desde cualquier pantalla.':'A welcoming identity, organized information and direct access to the professional on every screen.',
 'Tu siguiente web':'Your next website','empieza aquí.':'starts here.',
 'Tu negocio, tus objetivos y lo que imaginas. Dale forma a tu proyecto en unos minutos y guarda un resumen para el siguiente paso.':'Your business, your goals and what you have in mind. Shape your project in a few minutes and save a brief for the next step.',
 'Una idea clara.':'A clear idea.','Un diseño con intención.':'Design with purpose.','Una web que evoluciona.':'A website that evolves.',
 'Correo y redes próximamente.':'Email and social channels coming soon.',
 'Cuéntanos lo que imaginas.':'Tell us what you imagine.','¿Qué necesitas?':'What do you need?',
 'Una nueva página web':'A new website','Un catálogo o tienda':'A catalog or store','Mejorar una web existente':'Improve an existing website','Todavía lo estoy explorando':'I’m still exploring',
 'Guardar mi idea':'Save my idea',
 'Descarga un resumen en tu dispositivo. Este formulario no envía mensajes.':'Download a brief to your device. This form does not send messages.'
});
const textNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement.closest('script,style,#language-toggle,.preview-state')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
while(walker.nextNode()){const node=walker.currentNode;const key=node.textContent.trim();if(translations[key]) textNodes.push({node,spanish:node.textContent,english:node.textContent.replace(key,translations[key])});}
const languageButton=document.querySelector('#language-toggle');
function setLanguage(language){
 document.documentElement.lang=language;
 document.title=language==='en'?'Trazora Web Studio — Web Design & SEO in Panama':'Trazora Web Studio — Diseño web y SEO en Panamá';
 document.querySelector('meta[name="description"]').content=language==='en'?'Web design, responsive development, catalogs and SEO monitoring for businesses in Panama and beyond. Explore Trazora Web Studio and our Nutrivia project.':'Diseño web, desarrollo adaptable, catálogos y seguimiento SEO para negocios en Panamá. Conoce Trazora Web Studio y nuestro proyecto Nutrivia.';
 document.querySelector('#menu').setAttribute('aria-label',language==='en'?'Main navigation':'Navegación principal');
 document.querySelector('.service-list').setAttribute('aria-label',language==='en'?'Services':'Servicios');
 document.querySelector('.tech-icons').setAttribute('aria-label',language==='en'?'Web technologies':'Tecnologías web');
 document.querySelector('.project-preview').setAttribute('aria-label',language==='en'?'Visit Nutrivia, a Spanish-language website':'Ver la página de Nutrivia');
 document.querySelector('.project-screenshot').alt=language==='en'?'Actual Nutrivia homepage in Spanish, with its original logo and photograph of Viannette Lima.':'Captura real de Nutrivia: logo original, portada en español y fotografía de la Lic. Viannette Lima.';
 for(const item of textNodes)item.node.textContent=language==='en'?item.english:item.spanish;
 languageButton.querySelector('img').src=language==='en'?'assets/flag-es.svg':'assets/flag-us.svg';
 languageButton.title=language==='en'?'Español':'English';
 languageButton.setAttribute('aria-label',language==='en'?'Cambiar a español':'Switch to English');
 document.querySelector('[name="nombre"]').placeholder=language==='en'?'Your name':'Tu nombre';
 document.querySelector('[name="mensaje"]').placeholder=language==='en'?'I need a website for…':'Quiero una página para…';
 document.querySelector('[name="correo"]').placeholder=language==='en'?'you@example.com':'tu@correo.com';
 document.querySelector('.header .brand').setAttribute('aria-label',language==='en'?'Trazora Web Studio, home':'Trazora Web Studio, inicio');
 document.querySelector('.footer-icon[href^="mailto:"]').setAttribute('aria-label',language==='en'?'Email Trazora':'Enviar correo a Trazora');
 document.querySelector('.footer-icon[href^="https://www.instagram"]').setAttribute('aria-label',language==='en'?'Javier’s Instagram':'Instagram de Javier');
 document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link=>link.setAttribute('aria-label',language==='en'?'Chat on WhatsApp':'Conversar por WhatsApp'));
 updatePreviewLabel();
 status.textContent='';
}
languageButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='en'?'es':'en'));
setLanguage('en');

document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
 form.querySelector('[name="servicio"]').value=link.dataset.service;
}));

// The embedded site is intentionally kept in Spanish and is loaded near the project.
const stage=document.querySelector('.preview-stage');
const liveFrame=document.querySelector('.live-preview');
function updatePreviewLabel(){
 const live=document.querySelector('.preview-stage').classList.contains('is-live');
 const en=document.documentElement.lang==='en';
 document.querySelector('.preview-state').textContent=live?(en?'Live website · Spanish':'Sitio en vivo · Español'):(en?'Nutrivia preview · Spanish':'Vista de Nutrivia en español');
}
new ResizeObserver(entries=>{
 stage.style.setProperty('--preview-scale',String(entries[0].contentRect.width/1440));
}).observe(stage);
liveFrame.addEventListener('load',()=>{
 if(!liveFrame.getAttribute('src'))return;
 stage.classList.add('is-live');
 document.querySelector('.project-showcase').classList.add('has-live-preview');
 updatePreviewLabel();
});
const liveObserver=new IntersectionObserver(entries=>{
 if(!entries[0].isIntersecting)return;
 liveFrame.src=liveFrame.dataset.src;
 liveObserver.disconnect();
},{rootMargin:'250px'});
liveObserver.observe(stage);

const projectMotionObserver=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('project-in-view',entry.isIntersecting);
},{rootMargin:'100px'});
projectMotionObserver.observe(document.querySelector('.nutrivia-project'));

// Keep the floating contact shortcut out of the hero, services and project.
const floatingWhatsapp=document.querySelector('.whatsapp-float');
const visibleContactAreas=new Set();
const contactShortcutObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting)visibleContactAreas.add(entry.target);
  else visibleContactAreas.delete(entry.target);
 }
 floatingWhatsapp.hidden=visibleContactAreas.size===0;
},{threshold:0});
contactShortcutObserver.observe(document.querySelector('#contacto'));
contactShortcutObserver.observe(document.querySelector('.studio-footer'));

const revealTargets=document.querySelectorAll('.about-content,.tech-icons,.project,.contact-layout');
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}}),{threshold:.08});
revealTargets.forEach(el=>{el.classList.add('reveal');revealObserver.observe(el)});
