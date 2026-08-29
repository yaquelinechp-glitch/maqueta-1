const header = document.getElementById('header');
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (form.checkValidity()) {
    document.getElementById('formStatus').hidden = false;
    form.reset();
    t.applyPlaceholders();
  } else {
    form.reportValidity();
  }
});

/* ---- Translation EN/ES ---- */
const dict = {
  topbarText: { es: 'Proyectos en curso en CDMX, Monterrey y Guadalajara', en: 'Active projects in Mexico City, Monterrey and Guadalajara' },
  navHome: { es: 'Inicio', en: 'Home' },
  navServices: { es: 'Servicios', en: 'Services' },
  navProjects: { es: 'Proyectos', en: 'Projects' },
  navProcess: { es: 'Proceso', en: 'Process' },
  navCta: { es: 'Cotiza ahora', en: 'Get a quote' },
  heroTag: { es: 'Constructores licenciados · desde 2008', en: 'Licensed builders · since 2008' },
  heroTitle1: { es: 'Construimos lo que', en: 'We build what' },
  heroTitle2: { es: 'tu negocio necesita', en: 'your business needs' },
  heroSub: { es: 'Diseño, obra civil y entrega llave en mano. Control de presupuesto en tiempo real y entregas a tiempo, siempre.', en: 'Design, civil works and turnkey delivery. Real-time budget control and on-time handovers, always.' },
  heroCta1: { es: 'Solicitar cotización', en: 'Request a quote' },
  heroCta2: { es: 'Ver proyectos', en: 'View projects' },
  stat1: { es: 'años de experiencia', en: 'years of experience' },
  stat2: { es: 'proyectos entregados', en: 'projects delivered' },
  stat3: { es: 'clientes satisfechos', en: 'satisfied clients' },
  kickerServices: { es: '¿Qué hacemos?', en: 'What we do' },
  titleServices: { es: 'Servicios de construcción<br>integrales', en: 'Integrated<br>construction services' },
  card1Title: { es: 'Obra residencial', en: 'Residential works' },
  card1Desc: { es: 'Casas, ampliaciones, remodelaciones y acabados de lujo con supervisión de principio a fin.', en: 'Homes, extensions, remodels and luxury finishes with end-to-end supervision.' },
  card2Title: { es: 'Comercial e industrial', en: 'Commercial & industrial' },
  card2Desc: { es: 'Naves, oficinas, retail y bodegas. Cumplimiento normativo y plazos claros.', en: 'Warehouses, offices, retail and storage. Regulatory compliance and clear deadlines.' },
  card3Title: { es: 'Ingeniería estructural', en: 'Structural engineering' },
  card3Desc: { es: 'Cálculo, cimentaciones y estructuras de acero y concreto por ingenieros colegiados.', en: 'Calculations, foundations and steel & concrete structures by licensed engineers.' },
  card4Title: { es: 'Remodelaciones', en: 'Remodeling' },
  card4Desc: { es: 'Renovación de espacios existentes con mínima interrupción de tu operación diaria.', en: 'Renovation of existing spaces with minimum disruption to your daily operations.' },
  card5Title: { es: 'Llave en mano', en: 'Turnkey' },
  card5Desc: { es: 'Un solo contrato, una sola responsable. Te entregamos el proyecto terminado y funcionando.', en: 'One contract, one accountable partner. We hand over your finished, working project.' },
  card6Title: { es: 'Mantenimiento', en: 'Maintenance' },
  card6Desc: { es: 'Planes de mantenimiento preventivo y correctivo para cuidar tu inversión a largo plazo.', en: 'Preventive and corrective maintenance plans to protect your long-term investment.' },
  kickerProjects: { es: 'Trabajo reciente', en: 'Recent work' },
  titleProjects: { es: 'Proyectos que hablan<br>por nosotros', en: 'Projects that speak<br>for themselves' },
  proj1Title: { es: 'Torre Corporativa Ámbar', en: 'Ámbar Corporate Tower' },
  proj1Meta: { es: 'CDMX · 14,000 m² · 2024', en: 'Mexico City · 150,000 sq ft · 2024' },
  proj2Title: { es: 'Residencia Los Robles', en: 'Los Robles Residence' },
  proj2Meta: { es: 'Interlomas · 600 m² · 2024', en: 'Interlomas · 6,400 sq ft · 2024' },
  proj3Title: { es: 'Planta Industrial Norte', en: 'Northern Industrial Plant' },
  proj3Meta: { es: 'Monterrey · 22,000 m² · 2023', en: 'Monterrey · 237,000 sq ft · 2023' },
  kickerProcess: { es: 'Cómo trabajamos', en: 'How we work' },
  titleProcess: { es: 'Un proceso claro,<br>sin sorpresas', en: 'A clear process,<br>no surprises' },
  step1Title: { es: 'Diagnóstico', en: 'Assessment' },
  step1Desc: { es: 'Escuchamos tus necesidades y revisamos el sitio para entender el alcance real.', en: 'We listen to your needs and review the site to understand the true scope.' },
  step2Title: { es: 'Propuesta', en: 'Proposal' },
  step2Desc: { es: 'Presupuesto detallado, cronograma y planos. Todo por escrito, sin cargos ocultos.', en: 'Detailed quote, schedule and blueprints. Everything in writing, no hidden fees.' },
  step3Title: { es: 'Construcción', en: 'Construction' },
  step3Desc: { es: 'Reportes de avance semanales, control de calidad y supervisión dedicada.', en: 'Weekly progress reports, quality control and dedicated supervision.' },
  step4Title: { es: 'Entrega', en: 'Handover' },
  step4Desc: { es: 'Inspección final contigo, garantía incluida y acompañamiento post-obra.', en: 'Final inspection with you, warranty included and post-build support.' },
  ctaTitle: { es: '¿Listo para empezar<br>tu proyecto?', en: 'Ready to start<br>your project?' },
  ctaSub: { es: 'Déjanos tus datos y un especialista te contactará en menos de 24 horas.', en: 'Leave your details and a specialist will contact you in less than 24 hours.' },
  formName: { es: 'Nombre completo', en: 'Full name' },
  formPhone: { es: 'Teléfono', en: 'Phone' },
  formEmail: { es: 'Correo electrónico', en: 'Email address' },
  formType: { es: 'Tipo de proyecto', en: 'Project type' },
  optType: { es: 'Tipo de proyecto', en: 'Project type' },
  optResidential: { es: 'Residencial', en: 'Residential' },
  optCommercial: { es: 'Comercial', en: 'Commercial' },
  optIndustrial: { es: 'Industrial', en: 'Industrial' },
  optRemodel: { es: 'Remodelación', en: 'Remodeling' },
  formMsg: { es: 'Cuéntanos brevemente tu proyecto...', en: 'Tell us briefly about your project...' },
  formSubmit: { es: 'Solicitar cotización gratuita', en: 'Request a free quote' },
  formSuccess: { es: '¡Gracias! Tu solicitud fue recibida. Te contactaremos pronto.', en: 'Thank you! Your request was received. We will contact you soon.' },
  copyright: { es: 'SteelCraft Construcción. Todos los derechos reservados.', en: 'SteelCraft Construction. All rights reserved.' },
  footerAddr: { es: 'Av. Insurgentes Sur 1500, CDMX', en: 'Insurgentes Sur 1500, Mexico City' }
};

let lang = 'es';

const t = {
  apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] && dict[key][lang] !== undefined) {
        el.innerHTML = dict[key][lang];
      }
    });
    this.applyPlaceholders();
    this.updateButton();
  },
  applyPlaceholders() {
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key] && dict[key][lang] !== undefined) {
        el.setAttribute('placeholder', dict[key][lang]);
      }
    });
  },
  updateButton() {
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = lang === 'es' ? 'EN' : 'ES';
  }
};

document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  t.apply();
});

t.apply();
