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
  "Arco Studioto vertical para una conexión directa.": "A vertical format for a direct connection.",
  "CONVERSEMOS ↗": "LET’S TALK ↗",
  "Demostración de diseño": "Website design demo",
  "Computadora": "Desktop",
  "Celular": "Mobile",
  "Abrir en otra pestaña ↗": "Open in a new tab ↗",
  "Vista animada": "Animated preview",
  "ASESORÍA CON PERSPECTIVA": "ADVICE WITH PERSPECTIVE",
  "Claridad para tu empresa.": "Clarity for your business.",
  "Confianza para tu futuro.": "Confidence for your future.",
  "Corporativo": "Corporate",
  "Patrimonio": "Private wealth",
  "Contratos": "Contracts",
  "ÁREAS DE PRÁCTICA": "PRACTICE AREAS",
  "puesta en contexto.": "in context.",
  "Tu empresa.": "Your business.",
  "Constitución, acuerdos y decisiones comerciales.": "Arco Studiotion, agreements and commercial decisions.",
  "Tu patrimonio.": "Your wealth.",
  "Organización y una mirada de largo plazo.": "Organization and a long-term perspective.",
  "Tus acuerdos.": "Your agreements.",
  "Relaciones claras desde el primer paso.": "Clear relationships from the first step.",
  "EL SIGUIENTE PASO": "THE NEXT STEP",
  "Una buena": "A good",
  "conversación": "conversation",
  "lo cambia todo.": "changes everything.",
  "Conversemos ↗": "Let’s talk ↗",
  "Una firma cercana.": "An approachable firm.",
  "Una presencia a su altura.": "A presence to match.",
  "Portada": "Overview",
  "Especialidades": "Expertise",
  "ARQUITECTURA PARA HABITAR": "ARCHITECTURE FOR LIVING",
  "Diseño con intención.": "Thoughtful design.",
  "Espacios con sentido.": "Meaningful spaces.",
  "PROYECTOS CONCEPTUALES": "CONCEPT PROJECTS",
  "Una mirada.": "One perspective.",
  "Muchas formas de habitar.": "Many ways to live.",
  "Luz, calma y espacios abiertos.": "Light, calm and open spaces.",
  "Una nueva forma de trabajar.": "A new way to work.",
  "Estudio": "Studio",
  "EL ESTUDIO": "THE STUDIO",
  "La forma sigue": "Form follows",
  "a la vida.": "life.",
  "Contexto, materiales y personas.": "Context, materials and people.",
  "Todo empieza por escuchar.": "It all starts with listening.",
  "Diseñemos el siguiente espacio ↗": "Let’s design the next space ↗",
  "Una marca. Distintas maneras de contarla.": "One brand. Many ways to tell its story.",
  "Desliza para explorar publicaciones, ideas y campañas.": "Swipe to explore posts, ideas and campaigns.",
  "CONSULTORÍA / ESTRATEGIA": "CONSULTING / STRATEGY",
  "Tu marca": "Your brand",
  "tiene mucho": "has a lot",
  "que decir.": "to say.",
  "ENCUENTRA TU VOZ ↗": "FIND YOUR VOICE ↗",
  "Ideas claras.": "Clear ideas.",
  "Una presencia que se reconoce.": "A recognizable presence.",
  "Una voz propia.": "A voice of your own.",
  "Publicación de marca · Norte Studio": "Brand post · Norte Studio",
  "GUÍA DE MARCA": "BRAND GUIDE",
  "Define tu propósito.": "Define your purpose.",
  "Habla con claridad.": "Speak clearly.",
  "Diseña con intención.": "Design with intention.",
  "GUARDA ESTA IDEA": "SAVE THIS IDEA",
  "Contenido que aporta.": "Content with value.",
  "Diseño educativo · Norte Studio": "Educational design · Norte Studio",
  "El siguiente": "Your next",
  "capítulo": "chapter",
  "es tuyo.": "starts here.",
  "¿Tu marca refleja lo que haces?": "Does your brand reflect what you do?",
  "Hablemos de tu idea ↗": "Let’s talk about your idea ↗",
  "ESPACIO PARA CRECER": "ROOM TO GROW",
  "Diseñado para conectar.": "Designed to connect.",
  "Una conversación directa.": "A direct conversation.",
  "Historia vertical · Norte Studio": "Vertical story · Norte Studio",
  "ESTUDIO DE ARQUITECTURA": "ARCHITECTURE STUDIO",
  "Diseñar": "Designing",
  "otra forma": "a new way",
  "de vivir.": "to live.",
  "ESPACIOS / PERSONAS / CONTEXTO": "SPACES / PEOPLE / CONTEXT",
  "Proyectos que se recuerdan.": "Projects worth remembering.",
  "Campaña de estudio · Arco Studio": "Studio campaign · Arco Studio",
  "Decisiones claras.": "Clear decisions.",
  "Mirada de futuro.": "A forward view.",
  "Empresa · Patrimonio · Acuerdos": "Business · Wealth · Agreements",
  "EMPECEMOS POR CONVERSAR ↗": "LET’S START A CONVERSATION ↗",
  "Confianza, también en redes.": "Confidence, on social media too.",
  "Publicación profesional · Robles & Asociados": "Professional post · Robles & Asociados",
  "Diseñado para detener la mirada.": "Designed to make you look twice.",
  "Fotografía, tipografía y una identidad que conecta cada pieza.": "Photography, typography and an identity that connects every piece.",
  "ESTRATEGIA CON CRITERIO": "STRATEGY WITH PERSPECTIVE",
  "Tu visión merece una voz propia.": "Your vision deserves a voice of its own.",
  "La próxima": "The next",
  "versión de": "chapter of",
  "EMPIEZA CONTIGO": "IT STARTS WITH YOU",
  "Presencia con personalidad.": "Presence with personality.",
  "Dirección de arte · Marca personal": "Art direction · Personal brand",
  "IDEAS QUE TOMAN FORMA": "IDEAS TAKING SHAPE",
  "Menos": "Less",
  "ruido.": "noise.",
  "Más": "More",
  "marca.": "brand.",
  "Una identidad consistente.": "One consistent identity.",
  "Una presencia que conecta.": "A presence that connects.",
  "HAZ QUE SE NOTE ↗": "MAKE IT MATTER ↗",
  "Tipografía que habla.": "Typography that speaks.",
  "Campaña editorial · Identidad visual": "Editorial campaign · Visual identity",
  "UNA PREGUNTA IMPORTANTE": "ONE IMPORTANT QUESTION",
  "¿Tu marca": "Does your brand",
  "se siente": "feel",
  "como tú?": "like you?",
  "HABLEMOS DE TU SIGUIENTE PASO ↗": "LET’S TALK ABOUT YOUR NEXT STEP ↗",
  "Historias con intención.": "Stories with intention.",
  "Contenido para historias · Consultoría": "Story content · Consulting",
  "ARQUITECTURA PARA LA VIDA": "ARCHITECTURE FOR LIFE",
  "LUZ. MATERIA. CONTEXTO.": "LIGHT. MATERIAL. CONTEXT.",
  "El arte": "The art",
  "de habitar.": "of living.",
  "EXPLORA OTRA PERSPECTIVA ↗": "EXPLORE A NEW PERSPECTIVE ↗",
  "Espacios que cuentan algo.": "Spaces that tell a story.",
  "Campaña de arquitectura · Arco Studio": "Architecture campaign · Arco Studio",
  "PERSPECTIVA PARA DECIDIR": "PERSPECTIVE FOR DECISIONS",
  "Hay decisiones": "Some decisions",
  "que merecen": "deserve",
  "otra mirada.": "a fresh perspective.",
  "Empresa. Patrimonio. Acuerdos.": "Business. Wealth. Agreements.",
  "Claridad desde el primer paso.": "Clarity from the first step.",
  "Confianza sin excesos.": "Quiet confidence.",
  "Comunicación profesional · Robles & Asociados": "Professional communication · Robles & Asociados",
  "Una identidad que se reconoce.": "An identity worth remembering.",
  "Explora la colección y amplía cada diseño para conocer la idea detrás de la pieza.": "Explore the collection. Open a design to discover the thinking behind it.",
  "Anterior": "Previous",
  "Siguiente": "Next",
  "ESTRATEGIA DE MARCA": "BRAND STRATEGY",
  "De la inspiración al siguiente paso.": "From inspiration to your next step.",
  "Ideas con": "Ideas with",
  "dirección.": "direction.",
  "DALE FORMA A TU VISIÓN": "GIVE YOUR VISION SHAPE",
  "Ideas con identidad.": "Ideas with identity.",
  "Campaña de marca · Consultoría": "Brand campaign · Consulting",
  "Criterio para": "Counsel for",
  "lo que importa.": "what matters.",
  "& ASOCIADOS": "& ASSOCIATES",
  "Ver diseño": "View design",
  "Cerrar": "Close",
  "La propuesta": "The concept",
  "Concepto de muestra con marca ficticia.": "A sample concept for a fictional brand.",
  "Explorar propuestas": "Explore the concepts",
  "Diseño web": "Web design",
  "Contenido para redes": "Social content",
  "Todo": "All work",
  "Marca personal": "Personal brands",
  "Empresas": "Companies",
  "Antes de empezar": "Before we begin",
  "Una buena idea.": "A good idea.",
  "Las cosas claras.": "A clear way forward.",
  "No necesitas tener todo resuelto para dar el primer paso. Estas respuestas te ayudan a preparar tu proyecto.": "You do not need every detail figured out to take the first step. These answers can help you prepare your project.",
  "Hablemos de lo que necesitas": "Let’s talk about what you need",
  "¿Qué pasa después de enviarte mi consulta?": "What happens after I send an inquiry?",
  "Revisamos tu idea, el contenido que tienes y lo que necesitas conseguir. Acordamos el alcance, los entregables y una propuesta antes de comenzar.": "We review your idea, the content you have and what you need to achieve. We agree on the scope, deliverables and proposal before starting.",
  "¿Puedo contratar solo posts para redes?": "Can I book social media design on its own?",
  "Sí. Podemos trabajar publicaciones, carruseles, historias o banners sin crear una página web. Definimos juntos los formatos, la cantidad de piezas y las revisiones.": "Yes. We can work on posts, carousels, stories or banners without creating a website. We agree on the formats, number of designs and revisions together.",
  "¿Y si todavía no tengo textos o imágenes?": "What if I do not have copy or images yet?",
  "Podemos empezar con una conversación y una lista de lo que hace falta. Te ayudo a organizar la estructura y acordamos qué contenido debes aportar y qué diseño o redacción incluye el proyecto.": "We can start with a conversation and a list of what is needed. I help organize the structure, and we agree on the content you will provide and the design or copywriting included in the project.",
  "¿Cómo se definen el precio y los tiempos?": "How are pricing and timing decided?",
  "Dependen del alcance, las funciones y el contenido. La propuesta especifica qué se incluye, las etapas, las revisiones y el calendario que acordemos.": "They depend on the scope, functionality and content. The proposal sets out what is included, the stages, revisions and the schedule we agree on.",
  "¿Se puede seguir mejorando después?": "Can the website keep improving after launch?",
  "Sí. Podemos acordar mantenimiento, nuevas secciones, actualizaciones de contenido o seguimiento SEO según lo que necesite tu negocio.": "Yes. We can agree on maintenance, new sections, content updates or SEO monitoring based on your business needs.",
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
 document.querySelector('[name="mensaje"]').placeholder=language==='en'?'Tell me what you would like to create…':'Cuéntame qué te gustaría crear…';
 document.querySelector('[name="correo"]').placeholder=language==='en'?'you@example.com':'tu@correo.com';
 document.querySelector('.header .brand').setAttribute('aria-label',language==='en'?'OmegaOwl, home':'OmegaOwl, inicio');
 document.querySelector('.footer-icon[href^="mailto:"]').setAttribute('aria-label',language==='en'?'Email OmegaOwl':'Enviar correo a OmegaOwl');
 document.querySelector('.footer-icon[href^="https://www.instagram"]').setAttribute('aria-label',language==='en'?'OmegaOwl Instagram':'Instagram de OmegaOwl');
 renderCarousel();
 document.querySelector('#carousel-prev').setAttribute('aria-label',language==='en'?'Previous slide':'Diapositiva anterior');
 document.querySelector('#carousel-next').setAttribute('aria-label',language==='en'?'Next slide':'Diapositiva siguiente');
 document.querySelectorAll('img[data-alt-en]').forEach(img=>{img.alt=language==='en'?img.dataset.altEn:img.dataset.altEs});
 document.querySelector('.gallery-filters').setAttribute('aria-label',language==='en'?'Filter content':'Filtrar contenido');
 document.querySelector('.social-viewport').setAttribute('aria-label',language==='en'?'Social media design collection':'Colección de diseño para redes');
 document.querySelectorAll('.showcase-play').forEach(button=>button.setAttribute('aria-label',button.getAttribute('aria-pressed')==='true'?(language==='en'?'Play preview':'Reproducir recorrido'):(language==='en'?'Pause preview':'Pausar recorrido')));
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
 const viewport=document.querySelector('.social-viewport');
 const items=[...document.querySelectorAll('.gallery-item:not([hidden])')];
 if(!viewport||!items.length)return;
 const gap=parseFloat(getComputedStyle(document.querySelector('.social-track')).gap)||24;
 const step=items[0].getBoundingClientRect().width+gap;
 const index=Math.round(viewport.scrollLeft/step);
 const visible=Math.max(1,Math.round((viewport.clientWidth+gap)/step));
 const first=Math.min(items.length,index+1),last=Math.min(items.length,index+visible);
 const english=document.documentElement.lang==='en';
 document.querySelector('#carousel-count').textContent=first===last?(english?`Showing design ${first} of ${items.length}`:`Mostrando diseño ${first} de ${items.length}`):(english?`Showing designs ${first} to ${last} of ${items.length}`:`Mostrando diseños del ${first} al ${last} de ${items.length}`);
 const progress=document.querySelector('.gallery-progress>span');
 if(progress){progress.style.width=`${Math.min(100,viewport.clientWidth/viewport.scrollWidth*100)}%`;progress.style.left=`${viewport.scrollLeft/viewport.scrollWidth*100}%`}
 document.querySelector('#carousel-prev').disabled=viewport.scrollLeft<2;
 document.querySelector('#carousel-next').disabled=viewport.scrollLeft+viewport.clientWidth>=viewport.scrollWidth-2;
}
const socialViewport=document.querySelector('.social-viewport');
function moveGallery(direction){const item=document.querySelector('.gallery-item:not([hidden])');const gap=parseFloat(getComputedStyle(document.querySelector('.social-track')).gap)||24;socialViewport.scrollBy({left:direction*(item.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}
document.querySelector('#carousel-prev').addEventListener('click',()=>moveGallery(-1));
document.querySelector('#carousel-next').addEventListener('click',()=>moveGallery(1));
socialViewport.addEventListener('scroll',renderCarousel,{passive:true});
socialViewport.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();moveGallery(event.key==='ArrowRight'?1:-1)}});
new ResizeObserver(renderCarousel).observe(socialViewport);
const showcaseStates=[];
function paintShowcase(state,index){state.index=index;state.el.querySelectorAll('[data-scene]').forEach((scene,i)=>scene.classList.toggle('is-active',i===index));state.el.querySelectorAll('[data-scene-index]').forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)))}
function syncShowcase(state){
 clearTimeout(state.timer);
 const playing=state.visible&&!state.paused&&!state.hover&&!state.focus&&!document.hidden;
 state.el.classList.toggle('is-playing',playing);
 const en=document.documentElement.lang==='en';const button=state.el.querySelector('.showcase-play');
 button.textContent=state.paused?'▶':'Ⅱ';button.setAttribute('aria-pressed',String(state.paused));button.setAttribute('aria-label',state.paused?(en?'Play preview':'Reproducir recorrido'):(en?'Pause preview':'Pausar recorrido'));
 if(playing)state.timer=setTimeout(()=>{paintShowcase(state,(state.index+1)%3);syncShowcase(state)},matchMedia('(prefers-reduced-motion:reduce)').matches?6500:4200);
}
const showcaseObserver=new IntersectionObserver(entries=>{for(const entry of entries){const state=showcaseStates.find(s=>s.el===entry.target);if(state){state.visible=entry.isIntersecting;syncShowcase(state)}}},{threshold:.2});
document.querySelectorAll('[data-showcase]').forEach(el=>{
 const state={el,index:0,visible:false,paused:false,hover:false,focus:false,timer:0};showcaseStates.push(state);
 el.querySelectorAll('[data-scene-index]').forEach(button=>button.addEventListener('click',()=>{paintShowcase(state,Number(button.dataset.sceneIndex));syncShowcase(state)}));
 el.querySelector('.showcase-play').addEventListener('click',()=>{state.paused=!state.paused;if(!state.paused){state.hover=false;state.focus=false}syncShowcase(state)});
 el.addEventListener('mouseenter',()=>{state.hover=true;syncShowcase(state)});el.addEventListener('mouseleave',()=>{state.hover=false;syncShowcase(state)});
 el.addEventListener('focusin',()=>{state.focus=true;syncShowcase(state)});el.addEventListener('focusout',event=>{if(!el.contains(event.relatedTarget)){state.focus=false;syncShowcase(state)}});
 showcaseObserver.observe(el);syncShowcase(state);
});
document.addEventListener('visibilitychange',()=>showcaseStates.forEach(syncShowcase));

function filterGallery(category){
 document.querySelectorAll('[data-gallery-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.galleryFilter===category)));
 document.querySelectorAll('.gallery-item').forEach(item=>{item.hidden=category!=='all'&&item.dataset.category!==category});
 socialViewport.scrollTo({left:0,behavior:'instant'});renderCarousel();
}
document.querySelectorAll('[data-gallery-filter]').forEach(button=>button.addEventListener('click',()=>filterGallery(button.dataset.galleryFilter)));
document.querySelectorAll('[data-gallery-link]').forEach(link=>link.addEventListener('click',()=>filterGallery(link.dataset.galleryLink)));

// Expanded artwork stays inside this page, with a short brief for each fictional concept.
const designDialog=document.querySelector('.design-dialog');
const designCards=[...document.querySelectorAll('.gallery-item')];
const designBriefs=[
 {brand:'Norte Studio / Personal brand',es:['Una presencia propia.','Una fotografía cercana y una voz editorial para presentar a una profesional con personalidad y coherencia.','Dirección de arte, portada de campaña y adaptación para publicaciones.'],en:['A presence of your own.','A warm portrait and an editorial voice introduce an independent professional with personality and consistency.','Art direction, campaign cover and adaptations for social posts.']},
 {brand:'Norte Studio / Editorial',es:['Dale forma a tu visión.','Luz cálida, papelería y materiales reales construyen una imagen cercana para una marca de consultoría. Un mensaje breve conecta la inspiración con el siguiente paso.','Dirección de arte, fotografía conceptual y diseño de una campaña para redes.'],en:['Give your vision shape.','Warm light, stationery and tactile materials create an approachable image for a consulting brand. A short message connects inspiration with the next step.','Art direction, conceptual photography and social campaign design.']},
 {brand:'Norte Studio / Stories',es:['Una conversación empieza aquí.','Una historia vertical combina retrato y pregunta para invitar a conocer a la persona detrás de la marca.','Diseño de historias, composición vertical y llamada a la acción.'],en:['A conversation starts here.','A vertical story pairs a portrait with a question, inviting people to meet the person behind the brand.','Story design, vertical composition and a call to action.']},
 {brand:'Arco Studio / Architecture',es:['El espacio también comunica.','La luz, los materiales y una composición sobria presentan una propuesta arquitectónica con una identidad reconocible.','Campaña visual, dirección fotográfica conceptual y publicaciones de proyectos.'],en:['Spaces tell a story, too.','Light, materials and a restrained composition give an architectural concept a recognizable identity.','Visual campaign, conceptual photographic direction and project posts.']},
 {brand:'Robles & Asociados / Legal',es:['Claridad para inspirar confianza.','Arquitectura de piedra, sombras azules y luz dorada acompañan un mensaje claro. Una campaña sobria para presentar servicios jurídicos con personalidad.','Identidad editorial y contenido visual para servicios profesionales.'],en:['Clarity that builds confidence.','Stone architecture, blue shadows and golden light frame a clear message. A restrained campaign gives professional legal services a distinctive presence.','Editorial identity and visual content for professional services.']}
];
let activeDesign=0;
function paintDesign(index){
 activeDesign=index;
 const lang=document.documentElement.lang==='en'?'en':'es';
 const brief=designBriefs[index];
 const art=designCards[index].querySelector('.campaign-art').cloneNode(true);
 document.querySelector('.design-preview').replaceChildren(art);
 document.querySelector('.design-brand').textContent=lang==='en'?brief.brand:brief.brand.replace('Personal brand','Marca personal').replace('Stories','Historias').replace('Architecture','Arquitectura');
 document.querySelector('#design-title').textContent=brief[lang][0];
 document.querySelector('#design-description').textContent=brief[lang][1];
 document.querySelector('#design-scope').textContent=brief[lang][2];
 const available=designCards.filter(card=>!card.hidden);
 const position=available.indexOf(designCards[index]);
 document.querySelector('.design-position').textContent=`${position+1} / ${available.length}`;
 document.querySelector('.design-previous').disabled=position===0;
 document.querySelector('.design-next').disabled=position===available.length-1;
 document.querySelector('.design-previous').setAttribute('aria-label',lang==='en'?'Previous design':'Diseño anterior');
 document.querySelector('.design-next').setAttribute('aria-label',lang==='en'?'Next design':'Diseño siguiente');
 designDialog.scrollTop=0;
}
document.querySelectorAll('[data-design-open]').forEach(button=>button.addEventListener('click',()=>{
 paintDesign(Number(button.dataset.designOpen));designDialog.showModal();
}));
document.querySelector('.design-close').addEventListener('click',()=>designDialog.close());
designDialog.addEventListener('click',event=>{if(event.target===designDialog){const box=designDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)designDialog.close()}});
designDialog.querySelector('a[href="#contacto"]').addEventListener('click',()=>designDialog.close());
function stepDesign(direction){const available=designCards.filter(card=>!card.hidden);const index=available.indexOf(designCards[activeDesign])+direction;if(available[index])paintDesign(designCards.indexOf(available[index]))}
document.querySelector('.design-previous').addEventListener('click',()=>stepDesign(-1));
document.querySelector('.design-next').addEventListener('click',()=>stepDesign(1));
