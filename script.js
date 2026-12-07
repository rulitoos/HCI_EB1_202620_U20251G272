/* ==========================================================================
   DATOS DE EJEMPLO COHERENTES (OFERTAS, CURSOS, SECTORES, ALERTAS Y PERFIL)
   ========================================================================== */
const JOBS_DATA = [
  {
    id: 'job-1',
    title: 'Practicante Preprofesional de Desarrollo Web',
    company: 'NubeAndina Tech',
    initials: 'NA',
    area: 'Tecnología',
    modality: 'Remoto',
    experience: 'Prácticas',
    duration: '6 meses (renovable)',
    salary: 'S/ 1,350 / mes',
    location: 'Lima / Remoto',
    tags: ['HTML/CSS', 'JavaScript', 'Git', 'Mentoría'],
    description: 'Únete a nuestro equipo de producto digital para apoyar en la creación de interfaces web accesibles y responsivas junto a desarrolladores senior.',
    requirements: [
      'Estudiante de últimos ciclos de Ingeniería de Sistemas, Software o afines.',
      'Conocimientos básicos en HTML5, CSS3 y JavaScript.',
      'Ganas de aprender metodologías ágiles y trabajo colaborativo.'
    ],
    benefits: [
      'Horario flexible compatible con estudios universitarios.',
      'Mentoría personalizada semanal y acceso a plataforma de cursos.',
      'Seguro FOLA cubierto al 100% y bono de conectividad.'
    ]
  },
  {
    id: 'job-2',
    title: 'Asistente Junior de Análisis de Datos',
    company: 'Finanzas Claras Perú',
    initials: 'FC',
    area: 'Datos',
    modality: 'Híbrido',
    experience: 'Sin experiencia',
    duration: 'Contrato indefinido',
    salary: 'S/ 2,400 / mes',
    location: 'San Isidro, Lima',
    tags: ['Excel Avanzado', 'SQL Básico', 'Power BI'],
    description: 'Buscamos recién egresados con curiosidad analítica para estructurar reportes comerciales, limpiar bases de datos y crear tableros de seguimiento.',
    requirements: [
      'Egresado técnico o universitario de Economía, Ingeniería Industrial, Estadística o Administración.',
      'Dominio de tablas dinámicas en Excel; nociones de SQL o Power BI.',
      'No se requiere experiencia laboral previa.'
    ],
    benefits: [
      'Capacitación pagada durante los primeros 2 meses.',
      'Trabajo híbrido (3 días remoto, 2 en oficina).',
      'Planilla completa desde el primer día y EPS cubierta al 70%.'
    ]
  },
  {
    id: 'job-3',
    title: 'Practicante de Diseño UX/UI y Producto',
    company: 'Estudio Pulso Digital',
    initials: 'EP',
    area: 'Diseño',
    modality: 'Remoto',
    experience: 'Prácticas',
    duration: '6 meses',
    salary: 'S/ 1,400 / mes',
    location: '100% Remoto',
    tags: ['Figma', 'Prototipado', 'Investigación UX'],
    description: 'Participa en el diseño de experiencias centradas en el usuario para aplicaciones móviles de educación y salud financiera.',
    requirements: [
      'Portafolio académico o proyectos personales en Figma.',
      'Conocimiento de principios básicos de usabilidad y diseño responsivo.',
      'Buena comunicación y apertura al feedback.'
    ],
    benefits: [
      '100% remoto con equipo laptop asignado.',
      'Certificado de prácticas y línea de carrera a UX Designer Jr.',
      'Tarde libre por cumpleaños.'
    ]
  },
  {
    id: 'job-4',
    title: 'Analista de Operaciones y Mejora Continua',
    company: 'Logística Pacífico',
    initials: 'LP',
    area: 'Operaciones',
    modality: 'Híbrido',
    experience: 'Con experiencia',
    duration: 'Tiempo completo',
    salary: 'S/ 4,500 / mes',
    location: 'Callao / Híbrido',
    tags: ['KPIs', 'Lean Six Sigma', 'ERP', 'Liderazgo'],
    description: 'Lidera proyectos de optimización de tiempos de despacho, reducción de costos operativos y automatización de indicadores clave.',
    requirements: [
      '2+ años de experiencia en operaciones, logística o mejora de procesos.',
      'Experiencia manejando indicadores KPI y herramientas de análisis.',
      'Deseable certificación Lean Six Sigma Yellow o Green Belt.'
    ],
    benefits: [
      'Bono anual por cumplimiento de metas de hasta 1.5 sueldos.',
      'Movilidad corporativa y alimentación cubierta.',
      'EPS al 100% y programa de bienestar familiar.'
    ]
  },
  {
    id: 'job-5',
    title: 'Especialista de Producto Digital (Product Owner)',
    company: 'ConectaBanca',
    initials: 'CB',
    area: 'Tecnología',
    modality: 'Remoto',
    experience: 'Con experiencia',
    duration: 'Tiempo completo',
    salary: 'S/ 6,200 / mes',
    location: 'Remoto (Perú)',
    tags: ['Scrum', 'Backlog', 'Métricas de Producto'],
    description: 'Gestiona la hoja de ruta de nuestros canales digitales de ahorro, priorizando funcionalidades de alto impacto junto a equipos multidisciplinarios.',
    requirements: [
      '3 años de experiencia en gestión de productos digitales o proyectos ágiles.',
      'Experiencia definiendo historias de usuario, OKRs y analizando embudos de conversión.',
      'Excelente capacidad de comunicación con áreas de negocio y tecnología.'
    ],
    benefits: [
      'Trabajo 100% remoto con presupuesto anual para equipamiento.',
      '20 días hábiles de vacaciones al año + días personales.',
      'EPS al 100%, seguro oncológico y bono de desempeño semestral.'
    ]
  },
  {
    id: 'job-6',
    title: 'Coordinador/a de Marketing de Contenidos y CRM',
    company: 'VerdeVivo Salud',
    initials: 'VV',
    area: 'Marketing',
    modality: 'Presencial',
    experience: 'Sin experiencia',
    duration: 'Tiempo completo',
    salary: 'S/ 2,600 / mes',
    location: 'Miraflores, Lima',
    tags: ['Redacción', 'Email Marketing', 'Analítica Web'],
    description: 'Diseña campañas de fidelización, redacta contenidos educativos y mide la interacción de nuestra comunidad digital.',
    requirements: [
      'Egresado de Comunicaciones, Marketing o Publicidad.',
      'Excelente redacción y ortografía.',
      'Interés en analítica digital y automatización de correos.'
    ],
    benefits: [
      'Planilla completa con todos los beneficios de ley.',
      'Descuentos corporativos en salud y gimnasios.',
      'Línea de crecimiento hacia Jefatura de Marca.'
    ]
  }
];

const CAREER_SECTORS_DATA = {
  'Análisis de Datos': {
    transferable: ['Resolución estructurada de problemas', 'Presentación de informes ejecutivos', 'Atención al detalle', 'Conocimiento del negocio y clientes'],
    newSkills: ['SQL para consultas', 'Visualización en Power BI / Tableau', 'Estadística descriptiva', 'Limpieza de datos en Excel/Python'],
    roadmap: 'Mes 1: Domina Excel avanzado y fundamentos de SQL. Mes 2: Construye 2 tableros interactivos en Power BI usando datos públicos. Mes 3: Postula a roles híbridos de Analista de Negocio o Datos Jr. destacando tu experiencia previa en el sector.',
    courses: [
      { id: 'c-1', title: 'SQL y Bases de Datos desde Cero', provider: 'Academia Conecta', duration: '4 semanas', level: 'Inicial', desc: 'Aprende a consultar, filtrar y cruzar tablas reales para responder preguntas de negocio.' },
      { id: 'c-2', title: 'Storytelling con Power BI', provider: 'DataLab Latam', duration: '3 semanas', level: 'Intermedio', desc: 'Diseña dashboards claros y accionables para gerencia sin necesidad de programar.' }
    ]
  },
  'Diseño UX/UI': {
    transferable: ['Empatía con el usuario/cliente', 'Comunicación efectiva', 'Trabajo colaborativo', 'Facilitación de reuniones'],
    newSkills: ['Prototipado en Figma', 'Arquitectura de información', 'Pruebas de usabilidad', 'Sistemas de diseño accesibles'],
    roadmap: 'Mes 1: Aprende Figma y principios de jerarquía visual. Mes 2: Rediseña una app existente documentando tu proceso de investigación. Mes 3: Arma un portafolio con 2 casos de estudio y postula a roles UX Writer o UX Designer Jr.',
    courses: [
      { id: 'c-3', title: 'Fundamentos de Diseño UX/UI con Figma', provider: 'Escuela Digital', duration: '5 semanas', level: 'Inicial', desc: 'Crea wireframes, prototipos interactivos y componentes reutilizables desde cero.' },
      { id: 'c-4', title: 'Investigación con Usuarios en Proyectos Reales', provider: 'UX Perú', duration: '3 semanas', level: 'Inicial', desc: 'Aprende a realizar entrevistas, mapas de empatía y pruebas de usabilidad rápidas.' }
    ]
  },
  'Desarrollo Web Frontend': {
    transferable: ['Pensamiento lógico', 'Autonomía y aprendizaje continuo', 'Documentación clara', 'Orientación a resultados'],
    newSkills: ['HTML5 Semántico y CSS3', 'JavaScript Moderno (ES6+)', 'Control de versiones con Git', 'Consumo de APIs'],
    roadmap: 'Mes 1: Maqueta páginas responsivas con HTML y CSS. Mes 2: Agrega interactividad con JavaScript y publica tus proyectos en GitHub. Mes 3: Postula a prácticas o puestos trainee de Frontend.',
    courses: [
      { id: 'c-5', title: 'Desarrollo Web Moderno: HTML, CSS y JS', provider: 'Código Abierto', duration: '6 semanas', level: 'Inicial', desc: 'Construye aplicaciones web interactivas y adaptables a móvil y escritorio.' },
      { id: 'c-6', title: 'Git y GitHub para Trabajo en Equipo', provider: 'Academia Conecta', duration: '2 semanas', level: 'Inicial', desc: 'Domina el flujo profesional de ramas, commits y colaboración en proyectos de software.' }
    ]
  },
  'Gestión Ágil de Proyectos': {
    transferable: ['Coordinación de equipos', 'Planificación y seguimiento', 'Negociación con stakeholders', 'Gestión de tiempos'],
    newSkills: ['Marco Scrum y Kanban', 'Redacción de Historias de Usuario', 'Gestión de Backlog en Jira', 'Métricas de flujo'],
    roadmap: 'Mes 1: Estudia los roles y ceremonias de Scrum. Mes 2: Aplica tableros Kanban en tu trabajo actual para evidenciar mejoras. Mes 3: Postula como Scrum Master Jr. o Analista Funcional.',
    courses: [
      { id: 'c-7', title: 'Agilidad Práctica: Scrum y Kanban', provider: 'Ágil Latam', duration: '3 semanas', level: 'Inicial', desc: 'Implementa sprints, retrospectivas y tableros visuales para entregar valor continuo.' },
      { id: 'c-8', title: 'Gestión de Producto Digital para No Técnicos', provider: 'Academia Conecta', duration: '4 semanas', level: 'Intermedio', desc: 'Aprende a priorizar funcionalidades y comunicarte con equipos de desarrollo.' }
    ]
  }
};

const DEFAULT_PROFILE = {
  name: 'Camila Mendoza',
  role: 'Egresada de Ingeniería Industrial • En búsqueda activa',
  email: 'camila.mendoza@ejemplo.com',
  location: 'Lima, Perú',
  bio: 'Apasionada por la tecnología, la mejora de procesos y el análisis de datos. Busco oportunidades donde pueda aportar organización, aprendizaje rápido y soluciones prácticas.',
  education: 'Bachiller en Ingeniería Industrial — Universidad Nacional (2025)',
  experience: 'Practicante de Mejora Continua en Textil Sur (6 meses) • Proyectos académicos en análisis de datos y diseño web.',
  skills: ['Excel Avanzado', 'SQL Básico', 'HTML y CSS', 'Gestión de Procesos', 'Trabajo en equipo']
};

const DEFAULT_ALERTS = [
  {
    id: 'al-1',
    title: 'Nueva oferta compatible con tu perfil (94%)',
    desc: 'Finanzas Claras Perú publicó "Asistente Junior de Análisis de Datos" en modalidad híbrida.',
    time: 'Hace 25 min',
    jobId: 'job-2',
    read: false
  },
  {
    id: 'al-2',
    title: 'Tu postulación avanzó a "En evaluación"',
    desc: 'NubeAndina Tech está revisando tu perfil para Practicante Preprofesional de Desarrollo Web.',
    time: 'Hace 3 horas',
    jobId: 'job-1',
    read: false
  },
  {
    id: 'al-3',
    title: 'Recordatorio de preparación',
    desc: 'Completa tus habilidades en tu perfil para recibir mejores recomendaciones del asistente IA.',
    time: 'Ayer',
    jobId: null,
    read: true
  }
];

/* ==========================================================================
   ESTADO DE LA APLICACIÓN CON PERSISTENCIA EN LOCALSTORAGE
   ========================================================================== */
const STORAGE_KEY = 'conecta_empleo_state_v1';

let appState = {
  activeView: 'inicio',
  activePersona: 'estudiantes',
  studentFilter: 'Todos',
  searchQuery: '',
  catalogFilters: { area: 'Todas', modality: 'Todas', experience: 'Todas' },
  savedJobs: ['job-2'],
  applications: [
    { jobId: 'job-1', status: 'En evaluación', date: '05 Dic 2026' },
    { jobId: 'job-3', status: 'Recibida', date: '06 Dic 2026' }
  ],
  selectedSector: 'Análisis de Datos',
  savedCourses: ['c-1'],
  alerts: DEFAULT_ALERTS,
  profile: DEFAULT_PROFILE,
  a11y: { fontScale: 1, highContrast: false }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appState = {
        ...appState,
        ...parsed,
        catalogFilters: { ...appState.catalogFilters, ...(parsed.catalogFilters || {}) },
        profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) },
        a11y: { ...appState.a11y, ...(parsed.a11y || {}) }
      };
    }
  } catch (e) {
    console.warn('No se pudo leer localStorage:', e);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    console.warn('No se pudo guardar en localStorage:', e);
  }
}

/* ==========================================================================
   UTILIDADES DE UI (TOASTS, BADGES Y NAVEGACIÓN)
   ========================================================================== */
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6EE7B7" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase() || 'CE';
}

function updateNavBadges() {
  const savedCount = appState.savedJobs.length;
  const unreadAlerts = appState.alerts.filter(a => !a.read).length;

  const badgeSavedMobile = document.getElementById('badgeSavedMobile');
  const badgeSavedDesktop = document.getElementById('badgeSavedDesktop');
  if (savedCount > 0) {
    badgeSavedMobile.textContent = savedCount;
    badgeSavedMobile.style.display = 'inline-block';
    badgeSavedDesktop.textContent = savedCount;
    badgeSavedDesktop.style.display = 'inline-block';
  } else {
    badgeSavedMobile.style.display = 'none';
    badgeSavedDesktop.style.display = 'none';
  }

  const badgeAlertsMobile = document.getElementById('badgeAlertsMobile');
  const badgeAlertsDesktop = document.getElementById('badgeAlertsDesktop');
  const headerNotifDot = document.getElementById('headerNotifDot');
  if (unreadAlerts > 0) {
    badgeAlertsMobile.textContent = unreadAlerts;
    badgeAlertsMobile.style.display = 'inline-block';
    badgeAlertsDesktop.textContent = unreadAlerts;
    badgeAlertsDesktop.style.display = 'inline-block';
    headerNotifDot.style.display = 'block';
  } else {
    badgeAlertsMobile.style.display = 'none';
    badgeAlertsDesktop.style.display = 'none';
    headerNotifDot.style.display = 'none';
  }
}

function navigateTo(viewName) {
  appState.activeView = viewName;
  saveState();

  document.querySelectorAll('.view-section').forEach(sec => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });

  document.querySelectorAll('[data-nav]').forEach(btn => {
    const isActive = btn.getAttribute('data-nav') === viewName;
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.setAttribute('aria-current', 'page');
    } else {
      btn.removeAttribute('aria-current');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
  renderCurrentView();
}

function renderCurrentView() {
  updateNavBadges();
  updateHeaderProfileInfo();

  switch (appState.activeView) {
    case 'inicio':
      renderInicio();
      break;
    case 'ofertas':
      renderCatalogoOfertas();
      break;
    case 'guardadas':
      renderGuardadas();
      break;
    case 'alertas':
      renderAlertas();
      break;
    case 'perfil':
      renderPerfil();
      break;
  }
}

/* ==========================================================================
   RENDERIZADO DE TARJETAS DE EMPLEO REUTILIZABLES
   ========================================================================== */
function createJobCardHTML(job, options = {}) {
  const isSaved = appState.savedJobs.includes(job.id);
  const application = appState.applications.find(a => a.jobId === job.id);

  return `
    <article class="job-card" aria-label="Oferta: ${job.title} en ${job.company}">
      <div>
        <div class="job-card-top">
          <div style="display:flex; gap:0.75rem; align-items:flex-start; min-width:0;">
            <div class="company-badge" aria-hidden="true">${job.initials}</div>
            <div class="job-title-group">
              <h3 class="job-title">${job.title}</h3>
              <p class="job-company">${job.company} • ${job.location}</p>
            </div>
          </div>
          <button
            class="icon-btn ${isSaved ? 'saved' : ''}"
            onclick="toggleSaveJob('${job.id}')"
            aria-label="${isSaved ? 'Quitar de guardadas' : 'Guardar oferta'}: ${job.title}"
            title="${isSaved ? 'Quitar de guardadas' : 'Guardar oferta'}"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
          </button>
        </div>

        <div class="job-tags" style="margin-top:0.75rem;">
          <span class="tag tag-highlight">${job.experience}</span>
          <span class="tag">${job.modality}</span>
          <span class="tag">${job.duration}</span>
        </div>
      </div>

      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
          <span class="job-salary">${job.salary}</span>
          ${application ? `<span class="status-pill status-${application.status === 'Recibida' ? 'recibida' : application.status === 'En evaluación' ? 'evaluacion' : 'entrevista'}">${application.status}</span>` : ''}
        </div>

        <div class="job-card-actions">
          <button class="btn btn-secondary btn-sm" onclick="openJobDetail('${job.id}')">
            Ver detalles
          </button>
          <button
            class="btn btn-primary btn-sm"
            onclick="openApplyModal('${job.id}')"
            ${application ? 'disabled' : ''}
          >
            ${application ? 'Postulado ✓' : 'Postular'}
          </button>
        </div>
      </div>
    </article>
  `;
}

/* ==========================================================================
   VISTA 1: INICIO (ESTUDIANTES, PROFESIONALES Y CAMBIO DE SECTOR)
   ========================================================================== */
function renderInicio() {
  const firstName = appState.profile.name.split(' ')[0];
  document.getElementById('heroGreeting').textContent = `¡Hola, ${firstName}! Impulsa tu próximo paso laboral`;
  document.getElementById('heroSearchInput').value = appState.searchQuery;

  document.querySelectorAll('.persona-tab').forEach(tab => {
    const active = tab.getAttribute('data-persona') === appState.activePersona;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', active);
  });

  document.querySelectorAll('.persona-panel').forEach(panel => {
    panel.style.display = panel.id === `persona-${appState.activePersona}` ? 'block' : 'none';
  });

  if (appState.activePersona === 'estudiantes') {
    renderStudentRecommendations();
  } else if (appState.activePersona === 'profesionales') {
    renderProfessionalSection();
  } else if (appState.activePersona === 'transicion') {
    renderCareerTransitionSection();
  }
}

function switchPersona(persona) {
  appState.activePersona = persona;
  saveState();
  renderInicio();
}

/* --- A. Estudiantes y recién egresados --- */
function renderStudentRecommendations() {
  document.querySelectorAll('#studentFilterChips .chip').forEach(chip => {
    chip.classList.toggle('active', chip.getAttribute('data-filter') === appState.studentFilter);
  });

  const q = appState.searchQuery.trim().toLowerCase();
  const filtered = JOBS_DATA.filter(job => {
    const matchesSearch = !q || job.title.toLowerCase().includes(q) || job.company.toLowerCase().includes(q) || job.tags.some(t => t.toLowerCase().includes(q));
    if (!matchesSearch) return false;

    if (appState.studentFilter === 'Todos') {
      return job.experience === 'Prácticas' || job.experience === 'Sin experiencia';
    }
    if (appState.studentFilter === 'Prácticas') return job.experience === 'Prácticas';
    if (appState.studentFilter === 'Sin experiencia') return job.experience === 'Sin experiencia';
    if (appState.studentFilter === 'Remoto') return job.modality === 'Remoto' && (job.experience === 'Prácticas' || job.experience === 'Sin experiencia');
    return true;
  });

  const container = document.getElementById('studentJobsGrid');
  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><h3>No encontramos ofertas con ese filtro</h3><p>Prueba seleccionando "Todos" o limpiando el buscador.</p><button class="btn btn-secondary btn-sm" onclick="resetStudentFilters()">Mostrar todas</button></div>`;
    return;
  }
  container.innerHTML = filtered.map(job => createJobCardHTML(job)).join('');
}

function setStudentFilter(filter) {
  appState.studentFilter = filter;
  renderStudentRecommendations();
}

function resetStudentFilters() {
  appState.studentFilter = 'Todos';
  appState.searchQuery = '';
  document.getElementById('heroSearchInput').value = '';
  document.getElementById('headerSearchInput').value = '';
  renderStudentRecommendations();
}

function runStudentAI() {
  const skillsInput = document.getElementById('aiStudentSkills').value.trim();
  const projectInput = document.getElementById('aiStudentProject').value.trim();
  const output = document.getElementById('aiStudentOutput');

  if (!skillsInput && !projectInput) {
    showToast('Ingresa al menos una habilidad o proyecto para analizar.');
    return;
  }

  const text = `${skillsInput} ${projectInput}`.toLowerCase();
  let matches = [];

  if (text.includes('web') || text.includes('html') || text.includes('css') || text.includes('js') || text.includes('javascript') || text.includes('program')) {
    matches.push(JOBS_DATA[0]);
  }
  if (text.includes('dato') || text.includes('excel') || text.includes('sql') || text.includes('power bi') || text.includes('estad') || text.includes('industr')) {
    matches.push(JOBS_DATA[1]);
  }
  if (text.includes('ux') || text.includes('ui') || text.includes('figma') || text.includes('diseñ')) {
    matches.push(JOBS_DATA[2]);
  }
  if (text.includes('market') || text.includes('redac') || text.includes('comunic')) {
    matches.push(JOBS_DATA[5]);
  }
  if (matches.length === 0) {
    matches = [JOBS_DATA[0], JOBS_DATA[1]];
  }

  output.style.display = 'block';
  output.innerHTML = `
    <h4>Recomendaciones generadas para tu perfil:</h4>
    <p style="font-size:0.83rem; color:var(--text-muted); margin-bottom:0.5rem;">
      Detectamos afinidad con proyectos de <strong>${skillsInput || 'análisis y desarrollo'}</strong>. Te sugerimos postular primero a:
    </p>
    <ul class="ai-rec-list">
      ${matches.map(m => `
        <li class="ai-rec-item">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
            <strong>${m.title}</strong>
            <span class="tag tag-highlight">${m.modality}</span>
          </div>
          <div style="font-size:0.8rem; color:var(--text-muted); margin:0.2rem 0 0.45rem;">${m.company} • ${m.salary}</div>
          <button class="btn btn-secondary btn-sm" onclick="openJobDetail('${m.id}')">Revisar oferta</button>
        </li>
      `).join('')}
    </ul>
  `;
  showToast('Recomendaciones actualizadas según tus habilidades');
}

/* --- B. Profesionales con experiencia --- */
function renderProfessionalSection() {
  const selectA = document.getElementById('compareSelectA');
  const selectB = document.getElementById('compareSelectB');

  const prevA = selectA.value || 'job-4';
  const prevB = selectB.value || 'job-5';

  const optionsHTML = JOBS_DATA.map(j => `<option value="${j.id}">${j.title} (${j.company})</option>`).join('');
  selectA.innerHTML = optionsHTML;
  selectB.innerHTML = optionsHTML;

  selectA.value = prevA;
  selectB.value = prevB === prevA ? 'job-2' : prevB;

  renderApplicationsList();
}

function compareSelectedJobs() {
  const idA = document.getElementById('compareSelectA').value;
  const idB = document.getElementById('compareSelectB').value;

  if (idA === idB) {
    showToast('Selecciona dos ofertas diferentes para comparar.');
    return;
  }

  const jobA = JOBS_DATA.find(j => j.id === idA);
  const jobB = JOBS_DATA.find(j => j.id === idB);

  const resultBox = document.getElementById('comparisonResultContainer');
  resultBox.innerHTML = `
    <div class="comparison-table-wrapper">
      <table class="comparison-table" aria-label="Tabla comparativa de ofertas">
        <thead>
          <tr>
            <th>Criterio</th>
            <th>${jobA.title}<br><span style="font-weight:400; font-size:0.78rem; color:var(--text-muted);">${jobA.company}</span></th>
            <th>${jobB.title}<br><span style="font-weight:400; font-size:0.78rem; color:var(--text-muted);">${jobB.company}</span></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Salario</td>
            <td><strong>${jobA.salary}</strong></td>
            <td><strong>${jobB.salary}</strong></td>
          </tr>
          <tr>
            <td>Modalidad</td>
            <td>${jobA.modality} (${jobA.location})</td>
            <td>${jobB.modality} (${jobB.location})</td>
          </tr>
          <tr>
            <td>Experiencia</td>
            <td>${jobA.experience}</td>
            <td>${jobB.experience}</td>
          </tr>
          <tr>
            <td>Beneficios</td>
            <td><ul style="padding-left:1rem;">${jobA.benefits.map(b => `<li>${b}</li>`).join('')}</ul></td>
            <td><ul style="padding-left:1rem;">${jobB.benefits.map(b => `<li>${b}</li>`).join('')}</ul></td>
          </tr>
          <tr>
            <td>Acción</td>
            <td><button class="btn btn-primary btn-sm" onclick="openJobDetail('${jobA.id}')">Ver oferta A</button></td>
            <td><button class="btn btn-primary btn-sm" onclick="openJobDetail('${jobB.id}')">Ver oferta B</button></td>
          </tr>
        </tbody>
      </table>
    </div>
  `;

  // Explicación automática del asistente IA para profesionales
  const proAiBox = document.getElementById('proAiComparisonAnalysis');
  proAiBox.innerHTML = `
    <h4>Análisis comparativo (Simulación IA):</h4>
    <p style="font-size:0.85rem; margin-bottom:0.45rem;">
      • <strong>Flexibilidad:</strong> <em>${jobA.title}</em> ofrece modalidad <strong>${jobA.modality}</strong>, mientras que <em>${jobB.title}</em> trabaja en formato <strong>${jobB.modality}</strong>.
    </p>
    <p style="font-size:0.85rem;">
      • <strong>Compensación y enfoque:</strong> Si priorizas mayor remuneración base (${jobB.salary} vs ${jobA.salary}), revisa si cumples con los requisitos clave de ${jobB.company} (${jobB.tags.slice(0, 2).join(', ')}).
    </p>
  `;
  showToast('Comparación generada correctamente');
}

function renderApplicationsList() {
  const container = document.getElementById('applicationsListContainer');
  if (appState.applications.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>Aún no tienes postulaciones activas</h3><p>Explora el catálogo de ofertas y postula con un clic.</p><button class="btn btn-primary btn-sm" onclick="navigateTo('ofertas')">Explorar ofertas</button></div>`;
    return;
  }

  const statusOrder = ['Recibida', 'En evaluación', 'Entrevista'];

  container.innerHTML = appState.applications.map(app => {
    const job = JOBS_DATA.find(j => j.id === app.jobId);
    if (!job) return '';
    const stepIndex = statusOrder.indexOf(app.status);
    const pillClass = app.status === 'Recibida' ? 'status-recibida' : app.status === 'En evaluación' ? 'status-evaluacion' : 'status-entrevista';

    return `
      <div class="application-card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.75rem; flex-wrap:wrap;">
          <div>
            <h4 style="font-size:0.98rem;">${job.title}</h4>
            <p style="font-size:0.82rem; color:var(--text-muted);">${job.company} • Postulado el ${app.date}</p>
          </div>
          <span class="status-pill ${pillClass}">${app.status}</span>
        </div>

        <div class="progress-steps" aria-label="Progreso: ${app.status}">
          <div class="step-bar ${stepIndex >= 0 ? 'filled' : ''}" title="Recibida"></div>
          <div class="step-bar ${stepIndex >= 1 ? 'filled' : ''}" title="En evaluación"></div>
          <div class="step-bar ${stepIndex >= 2 ? 'filled' : ''}" title="Entrevista"></div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <span style="font-size:0.76rem; color:var(--text-muted);">Etapa ${stepIndex + 1} de 3: ${app.status}</span>
          <div style="display:flex; gap:0.45rem;">
            <button class="btn btn-secondary btn-sm" onclick="openJobDetail('${job.id}')">Ver oferta</button>
            ${stepIndex < 2 ? `<button class="btn btn-primary btn-sm" onclick="advanceApplicationStatus('${job.id}')">Simular avance</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function advanceApplicationStatus(jobId) {
  const statusOrder = ['Recibida', 'En evaluación', 'Entrevista'];
  const app = appState.applications.find(a => a.jobId === jobId);
  if (!app) return;

  const nextIndex = statusOrder.indexOf(app.status) + 1;
  if (nextIndex < statusOrder.length) {
    app.status = statusOrder[nextIndex];
    const job = JOBS_DATA.find(j => j.id === jobId);
    appState.alerts.unshift({
      id: 'al-' + Date.now(),
      title: `Actualización en tu postulación: ${app.status}`,
      desc: `Tu solicitud para "${job.title}" en ${job.company} pasó a la etapa: ${app.status}.`,
      time: 'Ahora mismo',
      jobId: job.id,
      read: false
    });
    saveState();
    updateNavBadges();
    renderApplicationsList();
    showToast(`Estado actualizado a "${app.status}"`);
  }
}

/* --- C. Cambio de sector: Explora una nueva carrera --- */
function renderCareerTransitionSection() {
  const sectorSelect = document.getElementById('targetSectorSelect');
  sectorSelect.value = appState.selectedSector;

  const data = CAREER_SECTORS_DATA[appState.selectedSector];
  const currentSkills = appState.profile.skills || [];

  document.getElementById('currentSkillsList').innerHTML = currentSkills
    .map(s => `<span class="skill-pill">${s}</span>`).join('');

  document.getElementById('transferableSkillsList').innerHTML = [
    ...data.transferable.map(s => `<span class="skill-pill transferable">✓ ${s}</span>`),
    ...data.newSkills.map(s => `<span class="skill-pill">+ Aprender: ${s}</span>`)
  ].join('');

  document.getElementById('careerRoadmapText').textContent = data.roadmap;

  const coursesContainer = document.getElementById('sectorCoursesGrid');
  coursesContainer.innerHTML = data.courses.map(course => {
    const isSaved = appState.savedCourses.includes(course.id);
    return `
      <div class="course-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:0.5rem; margin-bottom:0.4rem;">
            <span class="tag tag-highlight">${course.level} • ${course.duration}</span>
          </div>
          <h4 style="font-size:0.95rem; margin-bottom:0.2rem;">${course.title}</h4>
          <p style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.45rem;">${course.provider}</p>
          <p style="font-size:0.84rem; color:var(--navy-text);">${course.desc}</p>
        </div>
        <button
          class="btn ${isSaved ? 'btn-secondary' : 'btn-primary'} btn-sm btn-block"
          onclick="toggleSaveCourse('${course.id}', '${course.title}')"
        >
          ${isSaved ? 'Guardado en mi lista ✓' : 'Guardar curso'}
        </button>
      </div>
    `;
  }).join('');

  renderSavedCoursesList();
}

function handleSectorChange(newSector) {
  appState.selectedSector = newSector;
  saveState();
  renderCareerTransitionSection();
  showToast(`Explorando ruta hacia ${newSector}`);
}

function toggleSaveCourse(courseId, courseTitle) {
  const idx = appState.savedCourses.indexOf(courseId);
  if (idx > -1) {
    appState.savedCourses.splice(idx, 1);
    showToast(`Curso quitado de tu lista`);
  } else {
    appState.savedCourses.push(courseId);
    showToast(`Curso "${courseTitle}" guardado`);
  }
  saveState();
  renderCareerTransitionSection();
}

function renderSavedCoursesList() {
  const allCourses = Object.values(CAREER_SECTORS_DATA).flatMap(s => s.courses);
  const savedItems = allCourses.filter(c => appState.savedCourses.includes(c.id));
  const container = document.getElementById('savedCoursesList');

  if (savedItems.length === 0) {
    container.innerHTML = `<p style="font-size:0.84rem; color:var(--text-muted);">Aún no has guardado cursos. Selecciona alguno de los recomendados para armar tu plan.</p>`;
    return;
  }

  container.innerHTML = savedItems.map(c => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:0.55rem 0.75rem; background:var(--bg-main); border-radius:8px; margin-bottom:0.45rem; gap:0.5rem;">
      <div>
        <strong style="font-size:0.85rem; color:var(--navy-primary); display:block;">${c.title}</strong>
        <span style="font-size:0.76rem; color:var(--text-muted);">${c.provider} • ${c.duration}</span>
      </div>
      <button class="btn btn-secondary btn-sm" onclick="toggleSaveCourse('${c.id}', '${c.title}')">Quitar</button>
    </div>
  `).join('');
}

function runTransitionAI() {
  const background = document.getElementById('aiTransitionBackground').value.trim();
  const output = document.getElementById('aiTransitionOutput');
  const sector = appState.selectedSector;
  const sectorInfo = CAREER_SECTORS_DATA[sector];

  output.style.display = 'block';
  output.innerHTML = `
    <h4>Plan de transición hacia ${sector}:</h4>
    <p style="font-size:0.84rem; margin-bottom:0.5rem;">
      Partiendo de tu experiencia en <strong>${background || appState.profile.role}</strong>, tu principal ventaja competitiva es tu contexto real de negocio.
    </p>
    <ul class="ai-rec-list">
      <li class="ai-rec-item"><strong>1. Habilidades puente:</strong> Destaca en tu CV "${sectorInfo.transferable.slice(0, 2).join('" y "')}".</li>
      <li class="ai-rec-item"><strong>2. Brecha técnica prioritaria:</strong> Enfócate primero en <em>${sectorInfo.newSkills[0]}</em> y <em>${sectorInfo.newSkills[1]}</em>.</li>
      <li class="ai-rec-item"><strong>3. Primer paso práctico:</strong> Guarda el curso <em>"${sectorInfo.courses[0].title}"</em> y realiza un proyecto aplicado a tu industria anterior.</li>
    </ul>
  `;
  showToast('Plan de orientación generado');
}

/* ==========================================================================
   VISTA 2: CATÁLOGO DE OFERTAS (BÚSQUEDA Y FILTROS COMPLETOS)
   ========================================================================== */
function renderCatalogoOfertas() {
  document.getElementById('catalogSearchInput').value = appState.searchQuery;
  document.getElementById('filterArea').value = appState.catalogFilters.area;
  document.getElementById('filterModality').value = appState.catalogFilters.modality;
  document.getElementById('filterExperience').value = appState.catalogFilters.experience;

  const q = appState.searchQuery.trim().toLowerCase();
  const { area, modality, experience } = appState.catalogFilters;

  const results = JOBS_DATA.filter(job => {
    const matchQuery = !q ||
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.area.toLowerCase().includes(q) ||
      job.tags.some(t => t.toLowerCase().includes(q));
    const matchArea = area === 'Todas' || job.area === area;
    const matchModality = modality === 'Todas' || job.modality === modality;
    const matchExp = experience === 'Todas' || job.experience === experience;
    return matchQuery && matchArea && matchModality && matchExp;
  });

  document.getElementById('catalogResultsCount').textContent = `${results.length} oferta${results.length === 1 ? '' : 's'} disponible${results.length === 1 ? '' : 's'}`;

  const grid = document.getElementById('catalogJobsGrid');
  if (results.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>No hay ofertas que coincidan con tu búsqueda</h3>
        <p>Intenta ampliar los filtros de área, modalidad o experiencia.</p>
        <button class="btn btn-secondary btn-sm" onclick="clearCatalogFilters()">Limpiar filtros</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = results.map(job => createJobCardHTML(job)).join('');
}

function handleGlobalSearch(value) {
  appState.searchQuery = value;
  document.getElementById('headerSearchInput').value = value;
  const heroInput = document.getElementById('heroSearchInput');
  const catInput = document.getElementById('catalogSearchInput');
  if (heroInput) heroInput.value = value;
  if (catInput) catInput.value = value;

  if (appState.activeView === 'inicio') {
    renderStudentRecommendations();
  } else if (appState.activeView === 'ofertas') {
    renderCatalogoOfertas();
  }
}

function updateCatalogFilter(key, value) {
  appState.catalogFilters[key] = value;
  renderCatalogoOfertas();
}

function clearCatalogFilters() {
  appState.searchQuery = '';
  appState.catalogFilters = { area: 'Todas', modality: 'Todas', experience: 'Todas' };
  document.getElementById('headerSearchInput').value = '';
  renderCatalogoOfertas();
}

/* ==========================================================================
   VISTA 3: GUARDADAS
   ========================================================================== */
function toggleSaveJob(jobId) {
  const idx = appState.savedJobs.indexOf(jobId);
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (idx > -1) {
    appState.savedJobs.splice(idx, 1);
    showToast(`Quitaste "${job.title}" de Guardadas`);
  } else {
    appState.savedJobs.push(jobId);
    showToast(`Guardaste "${job.title}"`);
  }
  saveState();
  renderCurrentView();
}

function renderGuardadas() {
  const savedList = JOBS_DATA.filter(j => appState.savedJobs.includes(j.id));
  const container = document.getElementById('savedJobsGrid');

  if (savedList.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>No tienes ofertas guardadas todavía</h3>
        <p>Usa el ícono de marcador en cualquier oferta para revisarla más tarde.</p>
        <button class="btn btn-primary btn-sm" onclick="navigateTo('ofertas')">Explorar ofertas</button>
      </div>
    `;
    return;
  }

  container.innerHTML = savedList.map(job => createJobCardHTML(job)).join('');
}

/* ==========================================================================
   VISTA 4: ALERTAS Y NOTIFICACIONES
   ========================================================================== */
function renderAlertas() {
  const container = document.getElementById('alertsListContainer');
  if (appState.alerts.length === 0) {
    container.innerHTML = `<div class="empty-state"><h3>Sin alertas pendientes</h3><p>Te avisaremos cuando aparezcan nuevas ofertas o cambie el estado de tus postulaciones.</p></div>`;
    return;
  }

  container.innerHTML = appState.alerts.map(alert => `
    <div class="alert-item ${alert.read ? 'read' : ''}">
      <div>
        <div style="display:flex; align-items:center; gap:0.5rem; margin-bottom:0.25rem;">
          ${!alert.read ? '<span class="tag tag-highlight">Nueva</span>' : ''}
          <span style="font-size:0.76rem; color:var(--text-muted);">${alert.time}</span>
        </div>
        <h4 style="font-size:0.96rem; margin-bottom:0.25rem;">${alert.title}</h4>
        <p style="font-size:0.86rem; color:var(--navy-text);">${alert.desc}</p>
        ${alert.jobId ? `<button class="btn btn-secondary btn-sm" style="margin-top:0.6rem;" onclick="openJobDetail('${alert.jobId}')">Ver oferta relacionada</button>` : ''}
      </div>
      ${!alert.read ? `<button class="btn btn-secondary btn-sm" onclick="markAlertRead('${alert.id}')">Marcar leída</button>` : ''}
    </div>
  `).join('');
}

function markAlertRead(alertId) {
  const item = appState.alerts.find(a => a.id === alertId);
  if (item) {
    item.read = true;
    saveState();
    renderAlertas();
    updateNavBadges();
  }
}

function markAllAlertsRead() {
  appState.alerts.forEach(a => a.read = true);
  saveState();
  renderAlertas();
  updateNavBadges();
  showToast('Todas las alertas marcadas como leídas');
}

/* ==========================================================================
   VISTA 5: PERFIL DE USUARIO (VISUALIZACIÓN Y EDICIÓN)
   ========================================================================== */
function updateHeaderProfileInfo() {
  const initials = getInitials(appState.profile.name);
  document.getElementById('headerAvatarInitials').textContent = initials;
  document.getElementById('headerAvatarName').textContent = appState.profile.name.split(' ')[0];
}

function renderPerfil() {
  const p = appState.profile;
  document.getElementById('profileAvatarLg').textContent = getInitials(p.name);
  document.getElementById('profileDisplayName').textContent = p.name;
  document.getElementById('profileDisplayRole').textContent = p.role;
  document.getElementById('profileDisplayMeta').textContent = `${p.location} • ${p.email}`;

  document.getElementById('profileDisplayBio').textContent = p.bio;
  document.getElementById('profileDisplayEducation').textContent = p.education;
  document.getElementById('profileDisplayExperience').textContent = p.experience;
  document.getElementById('profileDisplaySkills').innerHTML = p.skills
    .map(s => `<span class="skill-pill transferable">${s}</span>`).join('');
}

function toggleEditProfile(editing) {
  const viewBox = document.getElementById('profileReadMode');
  const editForm = document.getElementById('profileEditForm');

  if (editing) {
    const p = appState.profile;
    document.getElementById('editName').value = p.name;
    document.getElementById('editRole').value = p.role;
    document.getElementById('editEmail').value = p.email;
    document.getElementById('editLocation').value = p.location;
    document.getElementById('editBio').value = p.bio;
    document.getElementById('editEducation').value = p.education;
    document.getElementById('editExperience').value = p.experience;
    document.getElementById('editSkills').value = p.skills.join(', ');

    viewBox.style.display = 'none';
    editForm.style.display = 'block';
  } else {
    viewBox.style.display = 'block';
    editForm.style.display = 'none';
  }
}

function saveProfileChanges(event) {
  event.preventDefault();
  const skillsArray = document.getElementById('editSkills').value
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  appState.profile = {
    name: document.getElementById('editName').value.trim() || DEFAULT_PROFILE.name,
    role: document.getElementById('editRole').value.trim(),
    email: document.getElementById('editEmail').value.trim(),
    location: document.getElementById('editLocation').value.trim(),
    bio: document.getElementById('editBio').value.trim(),
    education: document.getElementById('editEducation').value.trim(),
    experience: document.getElementById('editExperience').value.trim(),
    skills: skillsArray.length ? skillsArray : ['Comunicación']
  };

  saveState();
  updateHeaderProfileInfo();
  renderPerfil();
  toggleEditProfile(false);
  showToast('Perfil actualizado y guardado');
}

/* ==========================================================================
   MODALES: DETALLE DE OFERTA Y CONFIRMACIÓN DE POSTULACIÓN
   ========================================================================== */
function openJobDetail(jobId) {
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) return;

  const isSaved = appState.savedJobs.includes(job.id);
  const application = appState.applications.find(a => a.jobId === job.id);

  const modalBody = document.getElementById('detailModalContent');
  modalBody.innerHTML = `
    <div class="modal-header">
      <div>
        <span class="tag tag-highlight" style="margin-bottom:0.4rem;">${job.area} • ${job.experience}</span>
        <h2 style="font-size:1.25rem;">${job.title}</h2>
        <p style="font-size:0.9rem; color:var(--text-muted);">${job.company} • ${job.location}</p>
      </div>
      <button class="icon-btn" onclick="closeModal('detailModal')" aria-label="Cerrar ventana">✕</button>
    </div>

    <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:1rem;">
      <span class="tag"><strong>Salario:</strong> ${job.salary}</span>
      <span class="tag"><strong>Modalidad:</strong> ${job.modality}</span>
      <span class="tag"><strong>Duración:</strong> ${job.duration}</span>
    </div>

    <div class="modal-section">
      <h4>Descripción del puesto</h4>
      <p style="font-size:0.9rem;">${job.description}</p>
    </div>

    <div class="modal-section">
      <h4>Requisitos</h4>
      <ul class="modal-list">
        ${job.requirements.map(r => `<li>${r}</li>`).join('')}
      </ul>
    </div>

    <div class="modal-section">
      <h4>Beneficios</h4>
      <ul class="modal-list">
        ${job.benefits.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>

    <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-top:1.25rem; padding-top:1rem; border-top:1px solid var(--border-color);">
      <button class="btn btn-secondary" onclick="toggleSaveJob('${job.id}'); openJobDetail('${job.id}');">
        ${isSaved ? 'Guardada ✓' : 'Guardar oferta'}
      </button>
      <button
        class="btn btn-primary"
        style="flex:1;"
        ${application ? 'disabled' : ''}
        onclick="closeModal('detailModal'); openApplyModal('${job.id}');"
      >
        ${application ? `Ya postulaste (${application.status})` : 'Postular ahora'}
      </button>
    </div>
  `;

  document.getElementById('detailModal').classList.add('open');
}

function openApplyModal(jobId) {
  const job = JOBS_DATA.find(j => j.id === jobId);
  if (!job) return;

  const modalBody = document.getElementById('applyModalContent');
  modalBody.innerHTML = `
    <div class="modal-header">
      <div>
        <h2 style="font-size:1.18rem;">Confirmar postulación</h2>
        <p style="font-size:0.86rem; color:var(--text-muted);">${job.title} — ${job.company}</p>
      </div>
      <button class="icon-btn" onclick="closeModal('applyModal')" aria-label="Cerrar confirmación">✕</button>
    </div>

    <div style="background:var(--bg-main); padding:0.9rem; border-radius:12px; margin-bottom:1rem; font-size:0.86rem;">
      <p style="margin-bottom:0.35rem;"><strong>Postulante:</strong> ${appState.profile.name}</p>
      <p style="margin-bottom:0.35rem;"><strong>Correo de contacto:</strong> ${appState.profile.email}</p>
      <p><strong>Habilidades incluidas:</strong> ${appState.profile.skills.join(', ')}</p>
    </div>

    <div class="form-group">
      <label for="applyNoteInput">Mensaje breve para el equipo de selección (opcional)</label>
      <textarea id="applyNoteInput" class="form-control" rows="3" placeholder="Ej. Me entusiasma esta oportunidad porque mis habilidades en..."></textarea>
    </div>

    <div style="display:flex; gap:0.65rem; justify-content:flex-end;">
      <button class="btn btn-secondary" onclick="closeModal('applyModal')">Cancelar</button>
      <button class="btn btn-primary" onclick="confirmApplication('${job.id}')">Enviar postulación</button>
    </div>
  `;

  document.getElementById('applyModal').classList.add('open');
}

function confirmApplication(jobId) {
  if (!appState.applications.some(a => a.jobId === jobId)) {
    const job = JOBS_DATA.find(j => j.id === jobId);
    appState.applications.unshift({
      jobId,
      status: 'Recibida',
      date: '07 Dic 2026'
    });
    appState.alerts.unshift({
      id: 'al-' + Date.now(),
      title: 'Postulación enviada con éxito',
      desc: `Tu solicitud para "${job.title}" en ${job.company} fue recibida.`,
      time: 'Ahora mismo',
      jobId: job.id,
      read: false
    });
    saveState();
  }
  closeModal('applyModal');
  renderCurrentView();
  showToast('¡Postulación confirmada! Puedes verla en Mis postulaciones');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('open');
}

/* ==========================================================================
   ACCESIBILIDAD (TAMAÑO DE TEXTO Y ALTO CONTRASTE)
   ========================================================================== */
function applyAccessibilitySettings() {
  document.documentElement.style.setProperty('--font-scale', appState.a11y.fontScale);
  document.body.classList.toggle('high-contrast', appState.a11y.highContrast);

  document.getElementById('fontScaleLabel').textContent = `${Math.round(appState.a11y.fontScale * 100)}%`;
  const contrastBtn = document.getElementById('toggleContrastBtn');
  contrastBtn.textContent = appState.a11y.highContrast ? 'Activado' : 'Desactivado';
  contrastBtn.className = `btn btn-sm ${appState.a11y.highContrast ? 'btn-primary' : 'btn-secondary'}`;
}

function changeFontSize(delta) {
  const next = Math.min(1.25, Math.max(0.9, +(appState.a11y.fontScale + delta).toFixed(2)));
  appState.a11y.fontScale = next;
  saveState();
  applyAccessibilitySettings();
}

function toggleHighContrast() {
  appState.a11y.highContrast = !appState.a11y.highContrast;
  saveState();
  applyAccessibilitySettings();
  showToast(appState.a11y.highContrast ? 'Alto contraste activado' : 'Alto contraste desactivado');
}

function toggleA11yPanel(forceState) {
  const panel = document.getElementById('a11yPanel');
  const isOpen = typeof forceState === 'boolean' ? forceState : !panel.classList.contains('open');
  panel.classList.toggle('open', isOpen);
  document.getElementById('a11yToggleBtn').setAttribute('aria-expanded', isOpen);
}

/* ==========================================================================
   INICIALIZACIÓN DE EVENTOS Y ARRANQUE
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  applyAccessibilitySettings();

  // Cerrar panel de accesibilidad o modales con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleA11yPanel(false);
      closeModal('detailModal');
      closeModal('applyModal');
    }
  });

  // Cerrar panel de accesibilidad al hacer clic fuera
  document.addEventListener('click', (e) => {
    const panel = document.getElementById('a11yPanel');
    const btn = document.getElementById('a11yToggleBtn');
    if (panel.classList.contains('open') && !panel.contains(e.target) && !btn.contains(e.target)) {
      toggleA11yPanel(false);
    }
  });

  // Restaurar vista activa guardada
  navigateTo(appState.activeView || 'inicio');
});
