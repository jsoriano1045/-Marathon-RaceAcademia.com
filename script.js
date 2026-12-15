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
  shareVideoButton.addEventListener('click', async () => {
    const shareUrl = new URL(downloadVideoLink.href, window.location.href);
    const shareData = {
      title: 'Marathon>Race Soccer Academy',
      text: 'INSIDE THE LAB — Marathon>Race Soccer Academy',
      url: shareUrl.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error?.name === 'AbortError') return;
      }
    }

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
