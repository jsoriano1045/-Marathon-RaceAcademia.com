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

const promoVideo = document.querySelector('.promo-frame');
if (promoVideo) {
  promoVideo.addEventListener('play', () => {
    promoVideo.muted = false;
    promoVideo.volume = 1;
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
    trainingInterest: form.elements.trainingType.value,
    goals: form.elements.goals.value || 'Not provided',
    _subject: 'Marathon>Race training inquiry',
  };

  try {
    const response = await fetch('https://formsubmit.co/ajax/sorianbryant@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
    status.textContent = 'Your training request was sent successfully.';
    form.reset();
  } catch (error) {
    status.textContent = 'The request could not be sent. Please try again or use the ForActive app.';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Create training request <span aria-hidden="true">↗</span>';
  }
});
