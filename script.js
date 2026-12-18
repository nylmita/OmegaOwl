const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('nav');
function updateMenuLabel(){
 const en=document.documentElement.lang==='en';
 const expanded=menuButton.getAttribute('aria-expanded')==='true';
 menuButton.querySelector('.sr-only').textContent=en?(expanded?'Close menu':'Open menu'):(expanded?'Cerrar menú':'Abrir menú');
}
const navLinks = [...document.querySelectorAll('#menu a')];
const sections = [document.querySelector('.hero'), ...['javier', 'sobre-mi', 'proyectos', 'contacto'].map(id => document.getElementById(id))];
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
  updateMenuLabel();
});
menu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  updateMenuLabel();
}));

const form = document.querySelector('#contact-form');
const status = document.querySelector('.form-status');
const prepared=document.querySelector('#prepared-consultation');
const whatsappDraft=document.querySelector('#continue-whatsapp');
function resetConsultation(){
 prepared.hidden=true;whatsappDraft.removeAttribute('href');status.textContent='';
}
function readBrief(){
 const en=document.documentElement.lang==='en';
 for(const name of ['nombre','mensaje']){
  const field=form.elements.namedItem(name);
  field.setCustomValidity(field.value.trim()?'':(en?'Please complete this field.':'Completa este campo.'));
 }
 const emailField=form.elements.namedItem('correo');
 emailField.setCustomValidity(emailField.validity.typeMismatch?(en?'Please enter a valid email address.':'Introduce un correo electrónico válido.'):'');
 if(!form.reportValidity())return null;
 const data=new FormData(form);
 const service=form.querySelector('[name="servicio"]').selectedOptions[0].textContent;
 const email=String(data.get('correo')||'').trim();
 const greeting=en?'Hi Javier! I would like to discuss a project.':'¡Hola, Javier! Me gustaría conversar sobre un proyecto.';
 return `${greeting}\n\n${en?'Service':'Servicio'}: ${service}\n${en?'Name':'Nombre'}: ${String(data.get('nombre')).trim()}${email?'\n'+(en?'Email':'Correo')+': '+email:''}\n\n${en?'My idea':'Mi idea'}:\n${String(data.get('mensaje')).trim()}`;
}
form.addEventListener('input',event=>{event.target.setCustomValidity?.('');resetConsultation()});
form.addEventListener('change',resetConsultation);
form.addEventListener('submit',event=>{
 event.preventDefault();
 const brief=readBrief();if(!brief)return;
 document.querySelector('#consultation-text').textContent=brief;
 whatsappDraft.href='https://wa.me/50761713656?text='+encodeURIComponent(brief);
 prepared.hidden=false;
 status.textContent=document.documentElement.lang==='en'?'Your inquiry is ready to review. No message has been sent.':'Tu consulta está lista para revisar. No se ha enviado ningún mensaje.';
 whatsappDraft.focus({preventScroll:true});
});
document.querySelector('#download-brief').addEventListener('click',()=>{
 const brief=readBrief();if(!brief)return;
 const url=URL.createObjectURL(new Blob(['OMEGAOWL\n\n'+brief],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download='omegaowl-project-brief.txt';
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
});

const translations = {
  "Saltar al contenido": "Skip to content",
  "WEB STUDIO": "WEB STUDIO",
  "Inicio": "Home",
  "Sobre mí": "About me",
  "Servicios": "Services",
  "Proyectos": "Projects",
  "Contacto": "Contact",
  "Diseño, desarrollo y presencia digital.": "Design, development & digital presence.",
  "Creo sitios web": "I create websites",
  "que se sienten": "that feel",
  "hechos para ti.": "made for you.",
  "Diseño y desarrollo web para negocios en Panamá y otros países. Páginas adaptables, catálogos y seguimiento SEO para destacar tu negocio en internet.": "Web design and development for businesses in Panama and beyond. Responsive websites, catalogs and SEO monitoring to help your business stand out online.",
  "Ver mis trabajos": "View my work",
  "Explora los servicios": "Explore my services",
  "DESLIZA PARA CONOCER MÁS": "SCROLL TO EXPLORE",
  "Detrás de OmegaOwl": "Behind OmegaOwl",
  "Hola, ¿qué tal?": "Hi there!",
  "Soy Javier.": "I’m Javier.",
  "Hablemos de tu idea": "Let’s talk about your idea",
  "Soy desarrollador de páginas web y la persona detrás de OmegaOwl.": "I’m a web developer and the person behind OmegaOwl.",
  "Me gusta dar forma a ideas y convertirlas en páginas claras, atractivas y cómodas de usar. Busco que cada proyecto refleje la personalidad de quien está detrás y ayude a presentar lo que ofrece.": "I enjoy turning ideas into clear, engaging websites that are easy to use. My goal is for each website to reflect your personality and show people what you offer.",
  "Mi enfoque reúne diseño, desarrollo y mejora continua: escuchar lo que necesitas, cuidar los detalles y construir una presencia digital que pueda evolucionar contigo.": "My approach brings together design, development and ongoing improvement: listening to what you need, caring about the details and building an online presence that can evolve with you.",
  "De la idea a la web.": "From idea to launch.",
  "Diseño páginas que se ven bien y funcionan": "I design websites that look great and work",
  "en cualquier dispositivo.": "on every device.",
  "Te acompaño desde la primera idea hasta la publicación de tu web. Creo páginas claras, con personalidad y fáciles de usar desde una computadora o un celular.": "I work with you from the first idea to launch, creating clear, distinctive websites that are easy to use on a computer or a phone.",
  "Encuentra lo que necesitas": "Find what you need",
  "Diseño y desarrollo web": "Web design & development",
  "Una página con identidad propia que explica tu negocio y guía a tus visitantes. Desde la primera idea hasta su publicación.": "From the initial idea to launch, I build a distinctive website that explains what your business offers and guides your visitors.",
  "Diseñemos tu web": "Let’s design your website",
  "Catálogos y tiendas": "Catalogs & online stores",
  "Productos bien presentados, navegación clara y una experiencia de compra pensada para tu negocio. El alcance se define contigo.": "Well-presented products, clear navigation and a shopping experience tailored to your business. We agree on the scope together.",
  "Presenta tus productos": "Showcase your products",
  "SEO y mantenimiento": "SEO & maintenance",
  "Seguimiento de tu visibilidad en buscadores, mejoras de contenido y mantenimiento para que tu página evolucione después de su publicación.": "Search visibility monitoring, content improvements and maintenance to help your website evolve after launch.",
  "Mejoremos tu presencia": "Improve your online presence",
  "Así damos forma a tu web.": "How we bring your website to life.",
  "Un punto de partida claro, con decisiones que revisamos juntos.": "A clear process, with decisions we review together.",
  "Entender tu idea": "Understand your idea",
  "Diseñar y revisar": "Design and review",
  "Preparar y publicar": "Prepare and launch",
  "Conversamos sobre tu negocio, a quién quieres llegar y qué necesita hacer tu página. Definimos el contenido y el alcance antes de empezar.": "We discuss your business, who you want to reach and what your website needs to do. We agree on the content and scope before starting.",
  "Preparo la estructura y el diseño para revisarlos contigo. Ajustamos textos, imágenes y navegación para que todo tenga sentido.": "I prepare the structure and design for us to review together. We refine the copy, images and navigation so everything works together.",
  "Desarrollo la página, revisamos cómo se ve y funciona en distintos dispositivos y preparo su publicación. Acordamos las mejoras y el mantenimiento según lo que necesites.": "I develop the website, we review how it looks and works on different devices, and I prepare it for launch. We agree on improvements and maintenance based on your needs.",
  "Lo que puedo crear para tu marca.": "What I can create for your brand.",
  "Tres direcciones de diseño para profesionales, empresas y marcas personales. Conceptos de muestra con nombres ficticios.": "Three design directions for professionals, companies and personal brands. Sample concepts using fictional names.",
  "El valor de": "The value of",
  "una buena": "a good",
  "decisión.": "decision.",
  "Conoce la firma": "Explore the firm",
  "Derecho corporativo · Patrimonio · Asesoría": "Corporate law · Private wealth · Advisory",
  "Profesionales y firmas": "Professionals & firms",
  "Una presencia que transmite confianza.": "A presence that inspires confidence.",
  "Una web para una firma de abogados: especialidades claras, presentación del equipo y solicitudes de consulta.": "A law firm website with clear practice areas, team profiles and consultation requests.",
  "Quiero una web profesional": "I need a professional website",
  "ARQUITECTURA": "ARCHITECTURE",
  "Espacios con": "Spaces with",
  "otra perspectiva.": "a new perspective.",
  "Proyectos · Estudio · Contacto": "Projects · Studio · Contact",
  "Empresas y equipos": "Companies & teams",
  "Tu empresa, presentada con claridad.": "Your company, clearly presented.",
  "Una web corporativa para arquitectura o ingeniería: servicios, portafolio de proyectos y contacto comercial.": "A corporate website for architecture or engineering, featuring services, a project portfolio and business inquiries.",
  "Hablemos de tu empresa": "Let’s talk about your company",
  "Marca personal y redes": "Personal brands & social media",
  "Tu identidad, más allá de la web.": "Your identity, beyond your website.",
  "Una propuesta para consultores, creadores y profesionales independientes: web personal y contenido visual que mantiene una misma identidad.": "A concept for consultants, creators and independent professionals: a personal website and visual content with a consistent identity.",
  "Diseñemos tu contenido": "Let’s design your content",
  "ELENA / CONSULTORÍA": "ELENA / CONSULTING",
  "Tu próxima": "Your next",
  "gran idea": "big idea",
  "empieza": "starts",
  "contigo.": "with you.",
  "ESTRATEGIA CON PROPÓSITO": "STRATEGY WITH PURPOSE",
  "Menos ruido.": "Less noise.",
  "Más dirección.": "More direction.",
  "CLARIDAD PARA TU MARCA": "CLARITY FOR YOUR BRAND",
  "Hagamos": "Let’s make",
  "espacio": "room",
  "para crecer.": "to grow.",
  "CONVERSEMOS": "LET’S TALK",
  "Estas propuestas ilustran posibilidades de diseño. No representan clientes reales ni proyectos contratados.": "These concepts illustrate design possibilities. They do not represent real clients or commissioned projects.",
  "Diseño de contenido para redes": "Social media content design",
  "Posts, carruseles, historias y banners con una identidad visual coherente para presentar tu marca y comunicar lo que ofreces.": "Posts, carousels, stories and banners with a consistent visual identity to introduce your brand and communicate what you offer.",
  "Creemos tus publicaciones": "Let’s create your posts",
  "Posts y contenido para redes": "Posts & social media content",
  "Páginas web y": "Websites &",
  "contenido para": "content for",
  "tu marca.": "your brand.",
  "Diseño páginas web y contenido para redes sociales con una identidad coherente. Desarrollo adaptable, catálogos y seguimiento SEO para profesionales y empresas en Panamá y otros países.": "I design websites and social media content with a consistent identity. Responsive development, catalogs and SEO monitoring for professionals and companies in Panama and beyond.",
  "Diseño para computadora y celular": "Desktop and mobile design",
  "Formulario y conexión con WhatsApp": "Inquiry form and WhatsApp connection",
  "Configuración SEO inicial y publicación": "Initial SEO setup and launch",
  "Categorías y fichas de productos": "Product categories and detail pages",
  "Catálogo por WhatsApp o compra en línea, según alcance": "WhatsApp catalog or online checkout, depending on scope",
  "Guía para actualizar tu contenido": "Guidance for updating your content",
  "Revisión técnica y de contenido": "Technical and content review",
  "Seguimiento de visibilidad e informe de mejoras": "Visibility monitoring and improvement reports",
  "Actualizaciones acordadas según tu sitio": "Updates agreed for your website",
  "Diseño adaptado a cada formato": "Design adapted to each format",
  "Piezas listas para publicar y textos acordados": "Ready-to-publish designs with agreed copy",
  "Cantidad de piezas y revisiones definidas contigo": "Number of designs and revisions agreed with you",
  "Explorar demostración": "Explore the demo",
  "Computadora y celular": "Desktop & mobile",
  "Publicación": "Feed post",
  "Carrusel interactivo": "Interactive carousel",
  "Historia vertical": "Vertical story",
  "Una idea clara, lista para el feed.": "One clear idea, ready for the feed.",
  "Formato vertical para una conexión directa.": "A vertical format for a direct connection.",
  "CONVERSEMOS ↗": "LET’S TALK ↗",
  "Demostración de diseño": "Website design demo",
  "Computadora": "Desktop",
  "Celular": "Mobile",
  "Abrir en otra pestaña ↗": "Open in a new tab ↗",
  "Proyecto destacado.": "Featured project.",
  "Sitio de nutrición y bienestar de la Lic. Viannette Lima. Servicios, catálogo de productos y contenidos en español, con una identidad cálida y cercana.": "A nutrition and wellness website for Viannette Lima, featuring services, a product catalog and Spanish-language content with a warm, approachable design.",
  "Ver proyecto": "View project",
  "Crear algo así": "Start a project",
  "Sobre el proyecto": "About the project",
  "El proyecto": "The project",
  "La experiencia": "The experience",
  "Diseño y desarrollo de una web adaptable con servicios, catálogo de productos y contenidos de bienestar.": "Design and development of a responsive website featuring services, a product catalog and wellness content.",
  "Una identidad cálida, información organizada y contacto directo con Viannette desde cualquier dispositivo.": "A warm design, organized information and direct contact with Viannette on any device.",
  "Ampliar vista": "Expand preview",
  "Explorar sitio": "Explore the website",
  "Tu próximo proyecto": "Your next project",
  "Tu siguiente web": "Your next website",
  "empieza aquí.": "starts here.",
  "Cuéntame sobre tu negocio, tus objetivos y la web que imaginas. Prepara tu consulta, revísala y continúa la conversación por WhatsApp.": "Tell me about your business, your goals and the website you have in mind. Prepare your inquiry, review it and continue the conversation on WhatsApp.",
  "Una idea clara.": "A clear idea.",
  "Un diseño con intención.": "Design with purpose.",
  "Una web que evoluciona.": "A website that evolves.",
  "Cuéntame sobre tu proyecto.": "Tell me about your project.",
  "¿Qué necesitas?": "What do you need?",
  "Una nueva página web": "A new website",
  "Un catálogo o una tienda": "A catalog or an online store",
  "Mejorar una web existente": "Improve an existing website",
  "Estoy explorando opciones": "I’m exploring my options",
  "Nombre": "Name",
  "Correo (opcional)": "Email (optional)",
  "Cuéntame sobre tu idea": "Tell me about your idea",
  "Preparar mi consulta": "Prepare my inquiry",
  "Tu consulta está lista. Revísala antes de continuar:": "Your inquiry is ready. Review it before continuing:",
  "Continuar por WhatsApp": "Continue on WhatsApp",
  "Descargar resumen": "Download project summary",
  "Al preparar tu consulta, no se envía ningún mensaje. Podrás revisarla, editarla y enviarla desde WhatsApp.": "Preparing your inquiry does not send a message. You can review, edit and send it in WhatsApp.",
  "Desliza para explorar la captura.": "Scroll to explore the screenshot.",
  "Abrir la web actual": "Open the live website",
  "Correo": "Email",
  "Diseño y desarrollo web · Panamá": "Web design & development · Panama",
  "Volver arriba ↑": "Back to top ↑"
};
const textNodes=[];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(node){return node.parentElement.closest('script,style,#language-toggle,.preview-state,#preview-live')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
while(walker.nextNode()){const node=walker.currentNode;const key=node.textContent.trim();if(translations[key]) textNodes.push({node,spanish:node.textContent,english:node.textContent.replace(key,translations[key])});}
const languageButton=document.querySelector('#language-toggle');
function setLanguage(language,remember=false){
 if(remember){try{localStorage.setItem('omegaowl-language',language)}catch{}}
 resetConsultation();
 document.documentElement.lang=language;
 updateMenuLabel();
 document.title=language==='en'?'OmegaOwl — Web & Social Media Design in Panama':'OmegaOwl — Diseño web y contenido en Panamá';
 document.querySelector('meta[name="description"]').content=language==='en'?'Websites and social media design for professionals, companies and personal brands. Responsive development, catalogs and SEO monitoring from Panama.':'Páginas web y contenido para redes sociales. Diseño adaptable, posts, catálogos y seguimiento SEO para profesionales y empresas en Panamá.';
 document.querySelector('#menu').setAttribute('aria-label',language==='en'?'Main navigation':'Navegación principal');
 document.querySelector('.service-list').setAttribute('aria-label',language==='en'?'Services':'Servicios');
 document.querySelector('.tech-icons').setAttribute('aria-label',language==='en'?'Web technologies':'Tecnologías web');
 for(const item of textNodes)item.node.textContent=language==='en'?item.english:item.spanish;
 languageButton.querySelector('img').src=language==='en'?'assets/flag-es.svg':'assets/flag-us.svg';
 languageButton.title=language==='en'?'Español':'English';
 languageButton.setAttribute('aria-label',language==='en'?'Switch to Spanish':'Cambiar a inglés');
 document.querySelector('[name="nombre"]').placeholder=language==='en'?'Your name':'Tu nombre';
 document.querySelector('[name="mensaje"]').placeholder=language==='en'?'I need a website for…':'Quiero una página para…';
 document.querySelector('[name="correo"]').placeholder=language==='en'?'you@example.com':'tu@correo.com';
 document.querySelector('.header .brand').setAttribute('aria-label',language==='en'?'OmegaOwl, home':'OmegaOwl, inicio');
 document.querySelector('.footer-icon[href^="mailto:"]').setAttribute('aria-label',language==='en'?'Email OmegaOwl':'Enviar correo a OmegaOwl');
 document.querySelector('.footer-icon[href^="https://www.instagram"]').setAttribute('aria-label',language==='en'?'OmegaOwl Instagram':'Instagram de OmegaOwl');
 renderCarousel();
 document.querySelector('#carousel-prev').setAttribute('aria-label',language==='en'?'Previous slide':'Diapositiva anterior');
 document.querySelector('#carousel-next').setAttribute('aria-label',language==='en'?'Next slide':'Diapositiva siguiente');
 document.querySelector('#concept-close').setAttribute('aria-label',language==='en'?'Close demo':'Cerrar demostración');
 document.querySelector('.footer-icon[href^="https://www.facebook"]').setAttribute('aria-label',language==='en'?'OmegaOwl Facebook':'Facebook de OmegaOwl');
 document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link=>link.setAttribute('aria-label',language==='en'?'Chat on WhatsApp':'Conversar por WhatsApp'));
}
languageButton.addEventListener('click',()=>setLanguage(document.documentElement.lang==='en'?'es':'en',true));
let initialLanguage='en';
try{const saved=localStorage.getItem('omegaowl-language');if(saved==='es'||saved==='en')initialLanguage=saved}catch{}
setLanguage(initialLanguage);

document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
 form.querySelector('[name="servicio"]').value=link.dataset.service;resetConsultation();
}));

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

const contactNight=document.querySelector('.contact-night');
if(contactNight){
 const nightObserver=new IntersectionObserver(entries=>{
  contactNight.classList.toggle('is-awake',entries[0].isIntersecting);
 },{threshold:0});
 nightObserver.observe(contactNight);
 const restContactNight=()=>contactNight.classList.toggle('is-resting',document.hidden);
 document.addEventListener('visibilitychange',restContactNight);
 restContactNight();

}

function renderCarousel(){
 const index=Number(document.querySelector('#carousel-count').dataset.index||0);
 const en=document.documentElement.lang==='en';
 const slides=en?[
 ['Less noise.','More direction.','CLARITY FOR YOUR BRAND'],
 ['Start with','your purpose.','A MESSAGE THAT MAKES SENSE'],
 ['One identity.','Every channel.','A CONSISTENT VISUAL LANGUAGE']
 ]:[['Menos ruido.','Más dirección.','CLARIDAD PARA TU MARCA'],['Empieza por','tu propósito.','UN MENSAJE CON SENTIDO'],['Una identidad.','Cada canal.','UN LENGUAJE VISUAL COHERENTE']];
 const copy=document.querySelector('#carousel-copy');copy.replaceChildren(document.createTextNode(slides[index][0]),document.createElement('br'),document.createTextNode(slides[index][1]));
 document.querySelector('#carousel-kicker').textContent=slides[index][2];
 document.querySelector('#carousel-count').textContent=`${index+1} / 3`;
}
for(const [id,step] of [['carousel-prev',-1],['carousel-next',1]])document.getElementById(id).addEventListener('click',()=>{const count=document.querySelector('#carousel-count');count.dataset.index=(Number(count.dataset.index||0)+step+3)%3;renderCarousel()});
const conceptDialog=document.querySelector('#concept-dialog');
const demoFrame=document.querySelector('#demo-frame');
document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{
 const url=`demos/${button.dataset.demo}.html?lang=${document.documentElement.lang}`;
 demoFrame.src=url;demoFrame.title=button.dataset.demoName+' · '+(document.documentElement.lang==='en'?'website concept':'concepto web');
 document.querySelector('#concept-dialog-brand').textContent=button.dataset.demoName;
 document.querySelector('#demo-visit').href=url;
 conceptDialog.classList.remove('mobile-preview');
 document.querySelectorAll('[data-device]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device==='desktop')));
 conceptDialog.showModal();document.body.classList.add('demo-is-open');
}));
document.querySelector('#concept-close').addEventListener('click',()=>conceptDialog.close());
conceptDialog.addEventListener('click',event=>{if(event.target===conceptDialog){const r=conceptDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)conceptDialog.close()}});
conceptDialog.addEventListener('close',()=>{demoFrame.removeAttribute('src');document.body.classList.remove('demo-is-open')});
document.querySelectorAll('[data-device]').forEach(button=>button.addEventListener('click',()=>{conceptDialog.classList.toggle('mobile-preview',button.dataset.device==='mobile');document.querySelectorAll('[data-device]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))}));
