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
  const brief=`TRAZORA WEB STUDIO — ${en?'Project brief':'Borrador del proyecto'}\n\n${en?'Name':'Nombre'}: ${data.get('nombre')}\n${en?'Email':'Correo'}: ${data.get('correo')}\n\n${en?'Project idea':'Idea del proyecto'}\n${data.get('mensaje')}\n`;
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
const textNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement.closest('script,style,#language-toggle')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
while(walker.nextNode()){const node=walker.currentNode;const key=node.textContent.trim();if(translations[key]) textNodes.push({node,spanish:node.textContent,english:node.textContent.replace(key,translations[key])});}
const languageButton=document.querySelector('#language-toggle');
function setLanguage(language){
 document.documentElement.lang=language;
 document.title=language==='en'?'Trazora Web Studio — Web Design & SEO in Panama':'Trazora Web Studio — Diseño web y SEO en Panamá';
 document.querySelector('meta[name="description"]').content=language==='en'?'Web design, responsive development, catalogs and SEO monitoring for businesses in Panama and beyond. Explore Trazora Web Studio and our Nutrivia project.':'Diseño web, desarrollo adaptable, catálogos y seguimiento SEO para negocios en Panamá. Conoce Trazora Web Studio y nuestro proyecto Nutrivia.';
 document.querySelector('#menu').setAttribute('aria-label',language==='en'?'Main navigation':'Navegación principal');
 document.querySelector('.skills-list').setAttribute('aria-label',language==='en'?'Services':'Servicios');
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
 status.textContent='';
}
languageButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='en'?'es':'en'));
setLanguage('en');

const revealTargets=document.querySelectorAll('.about-content,.tech-icons,.project,.contact-layout');
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}}),{threshold:.08});
revealTargets.forEach(el=>{el.classList.add('reveal');revealObserver.observe(el)});
