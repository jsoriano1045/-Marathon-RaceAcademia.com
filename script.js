const matrix = document.querySelector('#matrix');
if (matrix && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = matrix.getContext('2d');
  const digits = '0123456789'.split('');
  const elements = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
  const fontSize = 18;
  let width = 0;
  let height = 0;
  let scan = 0;
  let drops = [];
  let traces = [];

  const glyph = () => (Math.random() < 0.5
    ? digits[Math.floor(Math.random() * digits.length)]
    : elements[Math.floor(Math.random() * elements.length)]);

  const resize = () => {
    width = matrix.width = window.innerWidth;
    height = matrix.height = window.innerHeight;
    const count = Math.ceil(width / (fontSize * 1.7));
    drops = Array.from({ length: count }, (_, index) => ({
      x: index * fontSize * 1.7 + 4,
      y: Math.random() * height,
      speed: 0.28 + Math.random() * 0.42,
      text: glyph(),
      tick: Math.floor(Math.random() * 40),
    }));
    traces = Array.from({ length: 7 }, () => ({
      y: Math.random() * height,
      x: Math.random() * width,
      speed: 0.6 + Math.random() * 1.1,
      width: 80 + Math.random() * 180,
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    ctx.font = `600 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
    ctx.textBaseline = 'top';
    drops.forEach((drop) => {
      drop.tick += 1;
      if (drop.tick > 48) {
        drop.text = glyph();
        drop.tick = 0;
      }
      ctx.fillStyle = Math.random() > 0.97 ? 'rgba(232, 255, 232, 0.82)' : 'rgba(57, 255, 20, 0.38)';
      ctx.fillText(drop.text, drop.x, drop.y);
      drop.y += drop.speed;
      if (drop.y > height + fontSize) drop.y = -fontSize * 2;
    });
    traces.forEach((trace) => {
      ctx.strokeStyle = 'rgba(61, 255, 242, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, trace.y);
      ctx.lineTo(width, trace.y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(61, 255, 242, 0.85)';
      ctx.fillRect(trace.x, trace.y - 1.5, 18, 3);
      trace.x += trace.speed;
      if (trace.x > width) {
        trace.x = -20;
        trace.y = Math.random() * height;
      }
    });
    const gradient = ctx.createLinearGradient(0, scan - 40, 0, scan + 40);
    gradient.addColorStop(0, 'rgba(57, 255, 20, 0)');
    gradient.addColorStop(0.5, 'rgba(57, 255, 20, 0.16)');
    gradient.addColorStop(1, 'rgba(57, 255, 20, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, scan - 40, width, 80);
    scan = scan > height + 40 ? -40 : scan + 0.35;
    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize);
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const trainingType = document.querySelector('#training-type');
const languageToggle = document.querySelector('#language-toggle');

const spanishTranslations = {
  'Plans': 'Planes',
  'Our approach': 'Nuestra filosofía',
  'Trainer': 'Entrenador',
  'Video': 'Video',
  'Gallery': 'Galería',
  'Who it\'s for': 'Para quién es',
  'Coach Sign In': 'Acceso de entrenador',
  'Español / English': 'English / Español',
  'Let\'s train': 'Vamos a entrenar',
  'FOR PLAYERS WHO WANT MORE': 'PARA JUGADORES QUE QUIEREN MÁS',
  'Better players.': 'Mejores jugadores.',
  'Built here.': 'Hechos aquí.',
  'Every great player starts somewhere. Build your skills, find your confidence, and take your game further.': 'Todo gran jugador empieza en algún lugar. Desarrolla tus habilidades, encuentra tu confianza y lleva tu juego más lejos.',
  'Explore training': 'Explorar entrenamientos',
  'Get to know us': 'Conócenos',
  'Open in ForActive': 'Abrir en ForActive',
  'THE WORK YOU PUT IN TODAY': 'EL TRABAJO QUE HACES HOY',
  'SHOWS UP ON GAME DAY.': 'SE VE EL DÍA DEL PARTIDO.',
  'MADE FOR THE GAME': 'HECHO PARA EL JUEGO',
  'YOUR GAME. YOUR JOURNEY.': 'TU JUEGO. TU CAMINO.',
  'Put in the work.': 'Haz el trabajo.',
  'See the progress.': 'Ve el progreso.',
  'DEVELOPMENT WITH PURPOSE   /   EST. FOR THE LOVE OF THE GAME': 'DESARROLLO CON PROPÓSITO   /   POR AMOR AL JUEGO',
  'COACH CONTROL CENTER': 'CENTRO DE CONTROL DEL ENTRENADOR',
  'Player': 'Jugador',
  'progress.': 'progreso.',
  'Record attendance, training metrics, and coach observations for each athlete.': 'Registra asistencia, métricas de entrenamiento y observaciones del entrenador para cada atleta.',
  'Sign in with the coach account to open the dashboard.': 'Inicia sesión con la cuenta de entrenador para abrir el panel.',
  'Sign in': 'Iniciar sesión',
  'Sign in with Google': 'Iniciar sesión con Google',
  'Forgot password?': '¿Olvidaste tu contraseña?',
  'Coach email': 'Correo del entrenador',
  'Password': 'Contraseña',
  '+ Add Player': '+ Agregar jugador',
  'Export CSV': 'Exportar CSV',
  'Backup': 'Copia de seguridad',
  'Restore': 'Restaurar',
  'Print Report': 'Imprimir informe',
  'Sign out': 'Cerrar sesión',
  'SEARCH PLAYERS': 'BUSCAR JUGADORES',
  'Name or position': 'Nombre o posición',
  'Add a player to begin tracking progress.': 'Agrega un jugador para comenzar a registrar su progreso.',
  'PLAYER NAME': 'NOMBRE DEL JUGADOR',
  'Player name': 'Nombre del jugador',
  'Delete Player': 'Eliminar jugador',
  'EMAIL': 'CORREO',
  'PHONE': 'TELÉFONO',
  'AGE': 'EDAD',
  'POSITION': 'POSICIÓN',
  'Midfield': 'Centrocampista',
  'TRAINING PLAN': 'PLAN DE ENTRENAMIENTO',
  'No plan selected': 'Ningún plan seleccionado',
  'Print Player Card': 'Imprimir tarjeta del jugador',
  'Email Player': 'Enviar correo al jugador',
  'SMS Player': 'Enviar SMS al jugador',
  'Attendance Calendar': 'Calendario de asistencia',
  'SESSIONS': 'SESIONES',
  'ATTENDANCE': 'ASISTENCIA',
  'LATEST BALL MASTERY': 'ÚLTIMO DOMINIO DEL BALÓN',
  'Log a training session': 'Registrar una sesión de entrenamiento',
  'DATE': 'FECHA',
  'SESSION': 'SESIÓN',
  'Present': 'Presente',
  'Absent': 'Ausente',
  'Late': 'Tarde',
  'SPEED / 100': 'VELOCIDAD / 100',
  'ENDURANCE / 100': 'RESISTENCIA / 100',
  'BALL MASTERY / 100': 'DOMINIO DEL BALÓN / 100',
  'FITNESS / 100': 'CONDICIÓN FÍSICA / 100',
  'COACH NOTES': 'NOTAS DEL ENTRENADOR',
  'Save Session': 'Guardar sesión',
  'Session history': 'Historial de sesiones',
  'THE GAME IS YOURS': 'EL JUEGO ES TUYO',
  'PUT IN THE WORK': 'PONLE TRABAJO',
  'GROW THROUGH THE GAME': 'CRECE CON EL JUEGO',
  'TRAINING WITH COACH SORIANO': 'ENTRENAMIENTO CON EL ENTRENADOR SORIANO',
  'Choose your': 'Elige tu',
  'plan.': 'plan.',
  'Marathon>Race plans for players who want to build over time. Listed prices do not include the service fee.': 'Los planes de Marathon>Race son para jugadores que quieren mejorar con el tiempo. Los precios no incluyen la tarifa de servicio.',
  'The Pacemaker': 'El Marcapasos',
  'The Foundation': 'La Fundación',
  'The Progression': 'La Progresión',
  'The Commitment': 'El Compromiso',
  'The Blueprint': 'El Plan',
  'The Collective': 'Lo Colectivo',
  'Running Partner · 30–45 min': 'Compañero de carrera · 30–45 min',
  'Individual session · 1.5 hr': 'Sesión individual · 1.5 h',
  '4-session bundle': 'Paquete de 4 sesiones',
  '8 sessions monthly': '8 sesiones mensuales',
  'Performance data tracking': 'Seguimiento de datos de rendimiento',
  'Class package · Group session 4+': 'Paquete de clases · Sesión grupal 4+',
  '+ Service Fee': '+ Tarifa de servicio',
  '1 session': '1 sesión',
  'Expires after 1 session': 'Vence después de 1 sesión',
  '4 sessions': '4 sesiones',
  'Renews: 1 month or 4 sessions': 'Renueva: 1 mes o 4 sesiones',
  'Auto-Pay': 'Pago automático',
  '8 sessions': '8 sesiones',
  'Renews: 1 month, 8-session limit': 'Renueva: 1 mes, límite de 8 sesiones',
  'Minimum commitment: 2 months': 'Compromiso mínimo: 2 meses',
  'Unlimited sessions': 'Sesiones ilimitadas',
  'Renews: 1 month': 'Renueva: 1 mes',
  'Minimum commitment: 12 months': 'Compromiso mínimo: 12 meses',
  '1 class/event': '1 clase/evento',
  'Expires: 1 month': 'Vence: 1 mes',
  'Auto-Pay recommended': 'Se recomienda el pago automático',
  'New purchases and renewals': 'Compras nuevas y renovaciones',
  'Request this plan': 'Solicitar este plan',
  'The Pacemaker — Running Partner': 'El Marcapasos — Compañero de carrera',
  'The Foundation — Individual session': 'La Fundación — Sesión individual',
  'The Progression — 4-session bundle': 'La Progresión — Paquete de 4 sesiones',
  'The Commitment — 8 sessions monthly': 'El Compromiso — 8 sesiones mensuales',
  'The Blueprint — Performance data tracking': 'El Plan — Seguimiento de datos de rendimiento',
  'The Collective — Group session 4+': 'Lo Colectivo — Sesión grupal 4+',
  'The Pacemaker provides young athletes with a supervised running partner, especially those who don\'t have someone to run alongside them. Each session focuses on building endurance, stamina, breathing control while running, and mental discipline. Training is tailored to each athlete\'s fitness level and goals, emphasizing consistency, confidence, and long-term development.': 'El Marcapasos brinda a jóvenes atletas un compañero de carrera supervisado, especialmente a quienes no tienen con quién entrenar. Cada sesión se enfoca en desarrollar resistencia, energía, control de la respiración al correr y disciplina mental. El entrenamiento se adapta al nivel físico y las metas de cada atleta, enfatizando la constancia, la confianza y el desarrollo a largo plazo.',
  'Every marathon begins with a strong foundation. At Marathon>Race, we believe true athletic development is a marathon, not a sprint. Our individual training sessions focus on ball mastery, passing, shooting, speed, agility, strength, and conditioning, tailored to each athlete\'s abilities. We prioritize proper technique, consistency, and long-term improvement rather than chasing short-term results.': 'Todo maratón comienza con una base sólida. En Marathon>Race creemos que el verdadero desarrollo deportivo es un maratón, no una carrera corta. Nuestras sesiones individuales se enfocan en el dominio del balón, los pases, los tiros, la velocidad, la agilidad, la fuerza y el acondicionamiento, adaptados a las habilidades de cada atleta. Priorizamos la técnica correcta, la constancia y la mejora a largo plazo.',
  'Progress isn\'t measured by how fast you start, but by how consistently you improve. At Marathon>Race, The Progression provides four structured training sessions focused on technical fundamentals, speed, strength, conditioning, and overall soccer performance. Each session builds upon the previous one, emphasizing purposeful repetition, discipline, and steady development rather than rushing toward immediate results.': 'El progreso no se mide por qué tan rápido comienzas, sino por qué tan constantemente mejoras. En Marathon>Race, La Progresión ofrece cuatro sesiones estructuradas enfocadas en fundamentos técnicos, velocidad, fuerza, acondicionamiento y rendimiento general en el fútbol.',
  'The marathon isn\'t about who starts the fastest, but who remains committed to the journey. At Marathon>Race, The Commitment provides eight personalized training sessions per month focused on technical development, speed, strength, endurance, conditioning, and game intelligence. Each session is designed to build upon previous progress, helping athletes develop discipline, confidence, and consistency while working toward their long-term goals.': 'El maratón no se trata de quién comienza más rápido, sino de quién permanece comprometido con el camino. En Marathon>Race, El Compromiso ofrece ocho sesiones personalizadas al mes enfocadas en el desarrollo técnico, la velocidad, la fuerza, la resistencia, el acondicionamiento y la inteligencia de juego.',
  'Every marathon has milestones, and every athlete deserves to see how far they\'ve come. At Marathon>Race, The Blueprint focuses on measuring long-term athletic development through structured data collection, including speed, strength, distance covered, ball touches, and technical improvements when measurable. Performance data is analyzed to identify strengths, weaknesses, and areas for continued growth. Parents receive a personalized monthly report featuring progress graphs, performance comparisons, coaching observations, and recommendations for future development.': 'Cada maratón tiene hitos, y cada atleta merece ver hasta dónde ha llegado. En Marathon>Race, El Plan se enfoca en medir el desarrollo deportivo a largo plazo mediante datos estructurados, incluyendo velocidad, fuerza, distancia recorrida, toques del balón y mejoras técnicas medibles.',
  'The marathon may be an individual journey, but no athlete has to run it alone. At Marathon>Race, The Collective brings athletes together to develop technical fundamentals, speed, agility, fitness, teamwork, and game intelligence through structured drills and competitive situations. We believe true development comes from challenging one another, building discipline, and improving consistently rather than chasing short-term victories.': 'El maratón puede ser un camino individual, pero ningún atleta tiene que recorrerlo solo. En Marathon>Race, Lo Colectivo reúne a los atletas para desarrollar fundamentos técnicos, velocidad, agilidad, condición física, trabajo en equipo e inteligencia de juego mediante ejercicios estructurados y situaciones competitivas.',
  'THE MARATHON MINDSET': 'LA MENTALIDAD DE MARATÓN',
  'Progress is a': 'El progreso es una',
  'practice.': 'práctica.',
  'Development doesn\'t happen overnight. It happens one touch, one session, and one challenge at a time.': 'El desarrollo no ocurre de la noche a la mañana. Ocurre con cada toque, cada sesión y cada reto.',
  'Start your journey': 'Comienza tu camino',
  'Master the ball': 'Domina el balón',
  'Build a strong technical foundation with purposeful touches and repetition.': 'Construye una base técnica sólida con toques y repeticiones con propósito.',
  'Think the game': 'Piensa el juego',
  'Develop awareness and make better decisions when it matters most.': 'Desarrolla la conciencia y toma mejores decisiones cuando más importa.',
  'Play with confidence': 'Juega con confianza',
  'Take what you learn in training onto the field with belief in your game.': 'Lleva lo aprendido en el entrenamiento al campo con confianza en tu juego.',
  'MEET THE COACH': 'CONOCE AL ENTRENADOR',
  'Coach': 'Entrenador',
  'Soriano.': 'Soriano.',
  'Marathon>Race | Pace Yourself': 'Marathon>Race | Conoce tu ritmo',
  'Marathon>Race means Marathon Over Race. We believe true athletic development is a marathon, not a sprint. Our mission is to develop stronger, smarter, and more confident athletes through soccer fundamentals, fitness, strength, and conditioning.': 'Marathon>Race significa Maratón sobre Carrera. Creemos que el verdadero desarrollo deportivo es un maratón, no una carrera corta. Nuestra misión es desarrollar atletas más fuertes, inteligentes y seguros mediante fundamentos del fútbol, acondicionamiento, fuerza y resistencia.',
  'We prioritize long-term growth over short-term results by emphasizing discipline, consistency, and purposeful training. Every session is another step toward lasting improvement.': 'Priorizamos el crecimiento a largo plazo sobre los resultados inmediatos, enfatizando la disciplina, la constancia y el entrenamiento con propósito. Cada sesión es otro paso hacia una mejora duradera.',
  'We don\'t train to be the best for one day. We train to become better every day.': 'No entrenamos para ser los mejores por un día. Entrenamos para mejorar cada día.',
  'Pace Yourself. Trust the Process. Go the Distance.': 'Conoce tu ritmo. Confía en el proceso. Llega hasta el final.',
  'Master of Science in Applied Behavioral Analysis': 'Maestría en Ciencias en Análisis Conductual Aplicado',
  'National University': 'National University',
  'Apple Valley Storm': 'Apple Valley Storm',
  'Head coach, U10': 'Entrenador principal, U10',
  'Victor Valley College': 'Victor Valley College',
  'Men\'s soccer assistant coach': 'Asistente de entrenador de fútbol masculino',
  'VVC coaching page': 'Página de entrenador de VVC',
  'EDUCATION': 'FORMACIÓN',
  'COACHED AT': 'ENTRENÓ EN',
  'SOCIAL MEDIA': 'REDES SOCIALES',
  'INSIDE THE LAB': 'DENTRO DEL LABORATORIO',
  'INSIDE THE': 'DENTRO DEL',
  'LAB.': 'LABORATORIO.',
  'An inside look at Marathon>Race training sessions.': 'Una mirada interna a las sesiones de entrenamiento de Marathon>Race.',
  'Share Video': 'Compartir video',
  'Download MP4': 'Descargar MP4',
  'Instagram': 'Instagram',
  'Facebook': 'Facebook',
  'Copy Link': 'Copiar enlace',
  'PHOTO GALLERY.': 'GALERÍA DE FOTOS.',
  'MARATHON>RACE MOMENTS': 'MOMENTOS MARATHON>RACE',
  'PHOTO': 'FOTOS',
  'GALLERY.': 'GALERÍA.',
  'See athletes working through training, conditioning, and game-day preparation.': 'Mira a los atletas entrenando, desarrollando su condición física y preparándose para el día del partido.',
  'Marathon>Race players praying before a session': 'Jugadores de Marathon>Race orando antes de una sesión',
  'Marathon>Race players training on the field.': 'Jugadores de Marathon>Race entrenando en el campo.',
  'Marathon>Race field session logo moment': 'Momento del logo de Marathon>Race en el campo',
  'Marathon>Race coach leading agility training': 'Entrenador de Marathon>Race dirigiendo entrenamiento de agilidad',
  'Marathon>Race night soccer training': 'Entrenamiento nocturno de fútbol de Marathon>Race',
  'Marathon>Race sunset training session': 'Sesión de entrenamiento al atardecer de Marathon>Race',
  'Marathon>Race sand agility drills': 'Ejercicios de agilidad en arena de Marathon>Race',
  'Marathon>Race sand running drill': 'Ejercicio de carrera en arena de Marathon>Race',
  'Marathon>Race field training session': 'Sesión de entrenamiento en el campo de Marathon>Race',
  'FOR THE LOVE OF THE GAME': 'POR AMOR AL JUEGO',
  'For the player': 'Para el jugador',
  'who\'s ready.': 'que está listo.',
  'Whether you\'re building your foundation or looking for an extra edge, this is a place to show up, work hard, and grow.': 'Ya sea que estés construyendo tu base o buscando una ventaja adicional, este es un lugar para presentarte, trabajar duro y crecer.',
  'Bring your ambition. We\'ll bring the purpose.': 'Trae tu ambición. Nosotros pondremos el propósito.',
  'Let\'s get to work': 'Manos a la obra',
  'YOUR NEXT MOVE': 'TU PRÓXIMO PASO',
  'Ready to put': '¿Listo para',
  'in the': 'poner',
  'work?': 'trabajo?',
  'Tell us what you\'re looking for and take the first step toward your next level.': 'Cuéntanos qué buscas y da el primer paso hacia tu próximo nivel.',
  'Let\'s talk training': 'Hablemos de entrenamiento',
  'PLAYER NAME': 'NOMBRE DEL JUGADOR',
  'YOUR EMAIL': 'TU CORREO',
  'PHONE NUMBER': 'NÚMERO DE TELÉFONO',
  'I\'M INTERESTED IN': 'ME INTERESA',
  'Choose your plan': 'Elige tu plan',
  'Not sure yet': 'Todavía no estoy seguro',
  'A LITTLE ABOUT YOUR GOALS': 'UN POCO SOBRE TUS METAS',
  'Create training request': 'Crear solicitud de entrenamiento',
  'Requests are sent directly to sorianobryant@gmail.com.': 'Las solicitudes se envían directamente a sorianobryant@gmail.com.',
  'MARATHON>RACE ATHLETES': 'ATLETAS MARATHON>RACE',
  'Open in the ForActive app': 'Abrir en la aplicación ForActive',
  'THE JOURNEY IS THE GAME.': 'EL CAMINO ES EL JUEGO.',
  'INSTAGRAM': 'INSTAGRAM',
  'BACK TO TOP': 'VOLVER ARRIBA',
};

const placeholderTranslations = {
  'Your name': 'Tu nombre',
  'you@example.com': 'tu@ejemplo.com',
  '(555) 555-5555': '(555) 555-5555',
  'What would you like to work on?': '¿En qué te gustaría trabajar?',
  'Individual / Group': 'Individual / Grupal',
  '80': '80',
  'Focus, improvements, and next steps': 'Enfoque, mejoras y próximos pasos',
};

const setLanguage = (language) => {
  document.documentElement.lang = language === 'es' ? 'es' : 'en';
  document.title = language === 'es'
    ? 'Marathon Soccer Academy | Entrena con propósito'
    : 'Marathon Soccer Academy | Train with purpose';
  if (!window.__marathonOriginalText) window.__marathonOriginalText = new WeakMap();
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = textNodes.nextNode())) {
    const current = node.textContent.trim();
    if (!current) continue;
    if (!window.__marathonOriginalText.has(node)) window.__marathonOriginalText.set(node, current);
    const original = window.__marathonOriginalText.get(node);
    node.textContent = language === 'es' && spanishTranslations[original]
      ? node.textContent.replace(current, spanishTranslations[original])
      : node.textContent.replace(current, original);
  }

  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((field) => {
    if (!field.dataset.originalPlaceholder) field.dataset.originalPlaceholder = field.placeholder;
    const original = field.dataset.originalPlaceholder;
    field.placeholder = language === 'es' && placeholderTranslations[original]
      ? placeholderTranslations[original]
      : original;
  });

  document.querySelectorAll('img[alt]').forEach((image) => {
    if (!image.dataset.originalAlt) image.dataset.originalAlt = image.alt;
    const original = image.dataset.originalAlt;
    image.alt = language === 'es' && spanishTranslations[original]
      ? spanishTranslations[original]
      : original;
  });

  document.querySelectorAll('option').forEach((option) => {
    if (!option.dataset.originalText) option.dataset.originalText = option.textContent.trim();
    const original = option.dataset.originalText;
    option.textContent = language === 'es' && spanishTranslations[original]
      ? spanishTranslations[original]
      : original;
  });

  if (languageToggle) {
    languageToggle.textContent = language === 'es' ? 'English / Español' : 'Español / English';
    languageToggle.setAttribute('aria-label', language === 'es' ? 'Switch to English' : 'Cambiar a español');
  }
  localStorage.setItem('marathonLanguage', language);
};

languageToggle?.addEventListener('click', () => {
  const next = document.documentElement.lang === 'es' ? 'en' : 'es';
  setLanguage(next);
});

setLanguage(localStorage.getItem('marathonLanguage') || 'en');
const coachSignInLink = document.querySelector('#coach-sign-in-link');
const coachDashboardSection = document.querySelector('#dashboard');

const openCoachDashboard = () => {
  if (!coachDashboardSection) return;
  coachDashboardSection.hidden = false;
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Open navigation');
  navigation?.classList.remove('is-open');
  coachDashboardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

coachSignInLink?.addEventListener('click', (event) => {
  event.preventDefault();
  openCoachDashboard();
});

if (window.location.hash === '#dashboard') openCoachDashboard();

const promoVideo = document.querySelector('.promo-frame');
if (promoVideo) {
  const promoSources = [...promoVideo.querySelectorAll('source')];
  promoSources.forEach((source) => {
    source.addEventListener('error', () => {
      const nextSource = promoSources.find((item) => item !== source && item.dataset.fallbackTried !== 'true');
      if (!nextSource) return;
      nextSource.dataset.fallbackTried = 'true';
      promoVideo.src = nextSource.src;
      promoVideo.load();
    });
  });
  promoVideo.addEventListener('volumechange', () => {
    if (!promoVideo.muted && promoVideo.volume === 0) promoVideo.volume = 1;
  });
  promoVideo.addEventListener('play', () => {
    promoVideo.muted = false;
    promoVideo.volume = 1;
  });
}

const shareVideoButton = document.querySelector('#share-video');
const downloadVideoLink = document.querySelector('#download-video');
const shareMenu = document.querySelector('#video-share-menu');
const shareStatus = document.querySelector('#share-status');

const copyText = async (text) => {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  document.execCommand('copy');
  input.remove();
};

if (shareVideoButton && downloadVideoLink && shareMenu) {
  shareVideoButton.addEventListener('click', () => {
    shareMenu.hidden = !shareMenu.hidden;
  });

  document.querySelector('#share-copy')?.addEventListener('click', async () => {
    const shareUrl = new URL(downloadVideoLink.href, window.location.href).href;
    try {
      await copyText(shareUrl);
      shareStatus.textContent = 'Video link copied';
    } catch {
      shareStatus.textContent = 'Could not copy automatically';
    }
  });

  document.querySelector('#share-facebook')?.addEventListener('click', () => {
    const shareUrl = new URL(downloadVideoLink.href, window.location.href).href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank', 'noopener,noreferrer');
  });

  document.querySelector('#share-instagram')?.addEventListener('click', async () => {
    const shareUrl = new URL(downloadVideoLink.href, window.location.href).href;
    await copyText(shareUrl).catch(() => {});
    shareStatus.textContent = 'Video link copied — paste it in Instagram';
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  });
}

const photoGallery = document.querySelector('.photo-gallery');
const photoTrack = document.querySelector('.photo-track');
const lightbox = document.querySelector('.gallery-lightbox');
const lightboxImage = lightbox?.querySelector('img');
const lightboxClose = document.querySelector('.gallery-lightbox-close');

if (photoGallery && photoTrack) {
  const originalLinks = [...photoTrack.querySelectorAll('a')];
  originalLinks.forEach((link) => {
    const clone = link.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.tabIndex = -1;
    photoTrack.appendChild(clone);
  });

  let hovered = false;
  let lightboxHovered = false;
  let hoverTimer = null;
  let closeTimer = null;
  let animationFrame = null;

  const originalSetWidth = () => {
    const style = getComputedStyle(photoTrack);
    const gap = parseFloat(style.columnGap || style.gap) || 0;
    return originalLinks.reduce((total, link) => total + link.getBoundingClientRect().width, 0) + gap * (originalLinks.length - 1);
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  const openLightbox = (link) => {
    if (!lightbox || !lightboxImage) return;
    const image = link.querySelector('img');
    if (!image) return;
    clearTimeout(closeTimer);
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  photoGallery.addEventListener('mouseenter', () => {
    hovered = true;
  });
  photoGallery.addEventListener('mouseleave', () => {
    hovered = false;
  });
  lightbox?.addEventListener('mouseenter', () => {
    lightboxHovered = true;
    clearTimeout(closeTimer);
  });
  lightbox?.addEventListener('mouseleave', () => {
    lightboxHovered = false;
  });
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target === lightboxImage) closeLightbox();
  });

  photoTrack.addEventListener('click', (event) => {
    const link = event.target.closest('[data-lightbox]');
    if (!link) return;
    event.preventDefault();
    openLightbox(link);
  });
  photoTrack.addEventListener('mouseenter', (event) => {
    const link = event.target.closest('[data-lightbox]');
    if (!link || link.getAttribute('aria-hidden') === 'true' || window.matchMedia('(hover: none)').matches) return;
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => openLightbox(link), 220);
  }, true);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });

  const scrollGallery = () => {
    if (!hovered && !lightboxHovered && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      photoGallery.scrollLeft += 0.55;
      const setWidth = originalSetWidth();
      if (setWidth && photoGallery.scrollLeft >= setWidth) {
        photoGallery.scrollLeft -= setWidth;
      }
    }
    animationFrame = requestAnimationFrame(scrollGallery);
  };
  cancelAnimationFrame(animationFrame);
  scrollGallery();
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }
});

document.addEventListener('click', (event) => {
  if (!navigation.classList.contains('is-open')) return;
  if (!event.target.closest('.site-header')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
    menuButton.focus();
  }
});

document.querySelectorAll('[data-program]').forEach((link) => {
  link.addEventListener('click', () => {
    trainingType.value = link.dataset.program;
  });
});

document.querySelector('#inquiry-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  const status = document.querySelector('#form-status');
  submitButton.disabled = true;
  submitButton.textContent = 'Sending request...';
  status.textContent = 'Sending your training request...';

  const payload = {
    name: form.elements.playerName.value,
    email: form.elements.playerEmail.value,
    phone: form.elements.playerPhone.value,
    trainingInterest: form.elements.trainingType.value,
    goals: form.elements.goals.value || 'Not provided',
    _subject: 'Marathon>Race training inquiry',
    _autoresponse: `Hi ${form.elements.playerName.value}, thank you for contacting Marathon>Race Soccer Academy! We received your training request and Coach Bryant will reach out to you soon. If you need anything in the meantime, just reply to this email.`,
  };

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch('https://formsubmit.co/ajax/sorianobryant@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    const result = await response.json();
    if (result.success !== 'true' && result.success !== true) {
      throw new Error(result.message || 'The email service did not confirm the request.');
    }
    status.textContent = 'Your training request was sent successfully. A confirmation email is on its way to you.';
    form.reset();
  } catch (error) {
    if (error.name === 'AbortError') {
      status.textContent = 'This is taking longer than expected. The request may have been received; please check your email before trying again.';
    } else {
      console.error('Training request submission failed:', error);
      status.textContent = 'We could not confirm your request. Please check your email before trying again, or use the ForActive app.';
    }
  } finally {
    window.clearTimeout(timeoutId);
    submitButton.disabled = false;
    submitButton.innerHTML = 'Create training request <span aria-hidden="true">↗</span>';
  }
});

const dashboardLock = document.querySelector('#dashboard-lock');
const dashboardApp = document.querySelector('#dashboard-app');
const playerSearch = document.querySelector('#player-search');
const playerList = document.querySelector('#player-list');
const playerEmpty = document.querySelector('#player-empty');
const playerEditor = document.querySelector('#player-editor');
const playerNameInput = document.querySelector('#dashboard-player-name');
const playerEmailInput = document.querySelector('#dashboard-player-email');
const playerPhoneInput = document.querySelector('#dashboard-player-phone');
const playerAgeInput = document.querySelector('#dashboard-player-age');
const playerPositionInput = document.querySelector('#dashboard-player-position');
const playerPlanInput = document.querySelector('#dashboard-player-plan');
const sessionForm = document.querySelector('#session-form');
const sessionHistoryList = document.querySelector('#session-history-list');

const legacyStorageKey = 'marathonRaceCoachDashboardV1';
let dashboardPlayers = [];
let selectedPlayerId = null;

const saveDashboard = () => {
  window.dispatchEvent(new CustomEvent('coach-save', { detail: dashboardPlayers }));
};

window.coachDashboard = {
  legacyPlayers() {
    try {
      const data = JSON.parse(localStorage.getItem(legacyStorageKey) || '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  },
  open(players) {
    dashboardPlayers = Array.isArray(players) ? players : [];
    if (!dashboardPlayers.some((player) => player.id === selectedPlayerId)) {
      selectedPlayerId = dashboardPlayers[0]?.id || null;
    }
    coachDashboardSection.hidden = false;
    dashboardLock.hidden = true;
    dashboardApp.hidden = false;
    const sessionDate = document.querySelector('#session-date');
    if (sessionDate && !sessionDate.value) sessionDate.value = new Date().toISOString().slice(0, 10);
    renderPlayerList();
    renderSelectedPlayer();
  },
  close() {
    dashboardPlayers = [];
    selectedPlayerId = null;
    dashboardApp.hidden = true;
    dashboardLock.hidden = false;
    renderPlayerList();
  },
};

const selectedPlayer = () => dashboardPlayers.find((player) => player.id === selectedPlayerId);

const renderPlayerList = () => {
  if (!playerList) return;
  const search = (playerSearch?.value || '').trim().toLowerCase();
  const filtered = dashboardPlayers.filter((player) =>
    `${player.name} ${player.position} ${player.email}`.toLowerCase().includes(search)
  );
  playerList.innerHTML = '';
  filtered.forEach((player) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = player.id === selectedPlayerId ? 'active' : '';
    button.innerHTML = `<strong>${escapeDashboardHtml(player.name || 'Unnamed Player')}</strong><span>${escapeDashboardHtml(player.position || 'No position')} · ${player.sessions?.length || 0} sessions</span>`;
    button.addEventListener('click', () => {
      selectedPlayerId = player.id;
      renderPlayerList();
      renderSelectedPlayer();
    });
    playerList.appendChild(button);
  });
};

function escapeDashboardHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  })[character]);
}

const drawProgressChart = (sessions) => {
  const canvas = document.querySelector('#progress-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#061008';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = 'rgba(57,255,20,.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i += 1) {
    const y = 20 + i * ((height - 40) / 5);
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(width - 20, y);
    ctx.stroke();
  }
  const metrics = [
    { key: 'speed', color: '#39ff14' },
    { key: 'endurance', color: '#3dfff2' },
    { key: 'ball', color: '#ffd166' },
    { key: 'fitness', color: '#ff8fab' },
  ];
  const usable = sessions.filter((session) =>
    ['speed', 'endurance', 'ball', 'fitness'].some((key) => Number.isFinite(Number(session[key])))
  ).slice(-12);
  if (usable.length === 0) {
    ctx.fillStyle = '#8fbf9a';
    ctx.font = '14px sans-serif';
    ctx.fillText('Log sessions to build a progress chart.', 40, 140);
    return;
  }
  const plotWidth = width - 60;
  const plotHeight = height - 40;
  const step = usable.length > 1 ? plotWidth / (usable.length - 1) : plotWidth;
  metrics.forEach((metric) => {
    ctx.strokeStyle = metric.color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    usable.forEach((session, index) => {
      const value = Number(session[metric.key]) || 0;
      const x = 40 + step * index;
      const y = height - 20 - (value / 100) * plotHeight;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  });
};

const renderSelectedPlayer = () => {
  const player = selectedPlayer();
  if (!player) {
    playerEditor.hidden = true;
    playerEmpty.hidden = false;
    return;
  }
  playerEmpty.hidden = true;
  playerEditor.hidden = false;
  playerNameInput.value = player.name || '';
  playerEmailInput.value = player.email || '';
  playerPhoneInput.value = player.phone || '';
  playerAgeInput.value = player.age || '';
  playerPositionInput.value = player.position || '';
  playerPlanInput.value = player.plan || '';
  const sessions = player.sessions || [];
  const presentCount = sessions.filter((session) => session.attendance === 'Present').length;
  const attendance = sessions.length ? Math.round((presentCount / sessions.length) * 100) : 0;
  document.querySelector('#metric-sessions').textContent = sessions.length;
  document.querySelector('#metric-attendance').textContent = `${attendance}%`;
  document.querySelector('#metric-ball').textContent = sessions.length ? `${sessions[sessions.length - 1].ball || '-'}` : '-';
  drawProgressChart(sessions);
  sessionHistoryList.innerHTML = '';
  [...sessions].reverse().forEach((session) => {
    const item = document.createElement('article');
    item.className = 'session-history-item';
    item.innerHTML = `<strong>${escapeDashboardHtml(session.date)} · ${escapeDashboardHtml(session.type)} · ${escapeDashboardHtml(session.attendance)}</strong><span>Speed ${escapeDashboardHtml(session.speed || '-')} · Endurance ${escapeDashboardHtml(session.endurance || '-')} · Ball ${escapeDashboardHtml(session.ball || '-')} · Fitness ${escapeDashboardHtml(session.fitness || '-')}</span><p>${escapeDashboardHtml(session.notes || 'No coach notes.')}</p>`;
    sessionHistoryList.appendChild(item);
  });
  renderAttendanceCalendar();
  document.querySelector('#print-card-name').textContent = player.name || 'Unnamed Player';
  document.querySelector('#print-card-plan').textContent = player.plan || 'No plan selected';
  document.querySelector('#print-card-position').textContent = player.position || 'No position';
  document.querySelector('#print-card-age').textContent = player.age ? `Age ${player.age}` : 'Age -';
  document.querySelector('#print-card-attendance').textContent = `${attendance}% attendance`;
};

document.querySelector('#add-player')?.addEventListener('click', () => {
  const player = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: 'New Player',
    email: '',
    phone: '',
    age: '',
    position: '',
    plan: '',
    sessions: [],
  };
  dashboardPlayers.push(player);
  selectedPlayerId = player.id;
  saveDashboard();
  renderPlayerList();
  renderSelectedPlayer();
  playerNameInput.focus();
  playerNameInput.select();
});

[playerNameInput, playerEmailInput, playerPhoneInput, playerAgeInput, playerPositionInput, playerPlanInput].forEach((input) => {
  input?.addEventListener('input', () => {
    const player = selectedPlayer();
    if (!player) return;
    player.name = playerNameInput.value;
    player.email = playerEmailInput.value;
    player.phone = playerPhoneInput.value;
    player.age = playerAgeInput.value;
    player.position = playerPositionInput.value;
    player.plan = playerPlanInput.value;
    saveDashboard();
    renderPlayerList();
  });
});

document.querySelector('#delete-player')?.addEventListener('click', () => {
  const player = selectedPlayer();
  if (!player) return;
  if (!window.confirm(`Delete ${player.name || 'this player'} and all session history?`)) return;
  dashboardPlayers = dashboardPlayers.filter((item) => item.id !== player.id);
  selectedPlayerId = dashboardPlayers[0]?.id || null;
  saveDashboard();
  renderPlayerList();
  renderSelectedPlayer();
});

sessionForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const player = selectedPlayer();
  if (!player) return;
  player.sessions = player.sessions || [];
  player.sessions.push({
    date: document.querySelector('#session-date').value,
    type: document.querySelector('#session-type').value,
    attendance: document.querySelector('#session-attendance').value,
    speed: document.querySelector('#session-speed').value,
    endurance: document.querySelector('#session-endurance').value,
    ball: document.querySelector('#session-ball').value,
    fitness: document.querySelector('#session-fitness').value,
    notes: document.querySelector('#session-notes').value,
  });
  saveDashboard();
  sessionForm.reset();
  document.querySelector('#session-date').value = new Date().toISOString().slice(0, 10);
  renderPlayerList();
  renderSelectedPlayer();
});

playerSearch?.addEventListener('input', renderPlayerList);

let calendarDate = new Date();

const renderAttendanceCalendar = () => {
  const grid = document.querySelector('#attendance-calendar-grid');
  const title = document.querySelector('#attendance-calendar-title');
  const player = selectedPlayer();
  if (!grid || !title) return;
  if (!player) {
    grid.innerHTML = '';
    title.textContent = 'Attendance Calendar';
    return;
  }
  title.textContent = calendarDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  grid.innerHTML = '';
  ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach((label) => {
    const span = document.createElement('span');
    span.className = 'calendar-label';
    span.textContent = label;
    grid.appendChild(span);
  });
  const year = calendarDate.getFullYear();
  const month = calendarDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  for (let i = 0; i < firstDay; i += 1) {
    const blank = document.createElement('span');
    grid.appendChild(blank);
  }
  for (let day = 1; day <= days; day += 1) {
    const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const session = (player.sessions || []).find((item) => item.date === date);
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = String(day);
    if (session) button.className = session.attendance === 'Present' ? 'present' : session.attendance === 'Absent' ? 'absent' : 'late';
    button.title = session ? `${session.attendance} - ${session.type || 'Session'}` : 'No session logged';
    grid.appendChild(button);
  }
};

document.querySelector('#calendar-prev')?.addEventListener('click', () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1);
  renderAttendanceCalendar();
});
document.querySelector('#calendar-next')?.addEventListener('click', () => {
  calendarDate = new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1);
  renderAttendanceCalendar();
});

const openPlayerNotification = (method) => {
  const player = selectedPlayer();
  if (!player) return;
  const subject = encodeURIComponent('Marathon>Race training update');
  const message = encodeURIComponent(`Hello ${player.name || 'Player'},\n\nHere is your Marathon>Race training update.\nPlan: ${player.plan || 'No plan selected'}\n\nPace Yourself. Trust the Process.`);
  if (method === 'email') {
    if (!player.email) {
      window.alert('Add this player email address first.');
      return;
    }
    window.location.href = `mailto:${encodeURIComponent(player.email)}?subject=${subject}&body=${message}`;
  } else {
    if (!player.phone) {
      window.alert('Add this player phone number first.');
      return;
    }
    const phone = player.phone.replace(/[^0-9+]/g, '');
    window.location.href = `sms:${phone}?body=${message}`;
  }
};

document.querySelector('#email-player')?.addEventListener('click', () => openPlayerNotification('email'));
document.querySelector('#sms-player')?.addEventListener('click', () => openPlayerNotification('sms'));

document.querySelector('#export-csv')?.addEventListener('click', () => {
  const rows = [['Player','Email','Phone','Age','Position','Training Plan','Date','Session','Attendance','Speed','Endurance','Ball Mastery','Fitness','Notes']];
  dashboardPlayers.forEach((player) => {
    (player.sessions || []).forEach((session) => {
      rows.push([player.name,player.email,player.phone,player.age,player.position,player.plan,session.date,session.type,session.attendance,session.speed,session.endurance,session.ball,session.fitness,session.notes]);
    });
  });
  const csv = rows.map((row) => row.map((value) => `"${String(value || '').replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'marathon-race-player-progress.csv';
  link.click();
  URL.revokeObjectURL(url);
});

document.querySelector('#export-backup')?.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(dashboardPlayers, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'marathon-race-dashboard-backup.json';
  link.click();
  URL.revokeObjectURL(url);
});

document.querySelector('#import-backup')?.addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!Array.isArray(imported)) throw new Error('Invalid backup');
    dashboardPlayers = imported;
    selectedPlayerId = dashboardPlayers[0]?.id || null;
    saveDashboard();
    renderPlayerList();
    renderSelectedPlayer();
  } catch {
    window.alert('The backup file could not be restored.');
  }
  event.target.value = '';
});

document.querySelector('#print-report')?.addEventListener('click', () => {
  if (!selectedPlayer()) {
    window.alert('Select a player before printing.');
    return;
  }
  document.body.classList.remove('print-player-card-mode');
  window.print();
});

document.querySelector('#print-player-card')?.addEventListener('click', () => {
  if (!selectedPlayer()) {
    window.alert('Select a player before printing.');
    return;
  }
  document.body.classList.add('print-player-card-mode');
  window.print();
  setTimeout(() => document.body.classList.remove('print-player-card-mode'), 500);
});
