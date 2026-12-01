const matrix = document.querySelector('#matrix');
if (matrix && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = matrix.getContext('2d');
  let width = 0;
  let height = 0;
  let scan = 0;
  const nodes = [];

  const resize = () => {
    width = matrix.width = window.innerWidth;
    height = matrix.height = window.innerHeight;
    nodes.length = 0;
    const count = Math.min(42, Math.floor((width * height) / 32000));
    for (let i = 0; i < count; i += 1) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.5,
        a: Math.random() * 0.35 + 0.08,
      });
    }
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    nodes.forEach((node) => {
      ctx.fillStyle = `rgba(92, 214, 255, ${node.a})`;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fill();
    });
    const gradient = ctx.createLinearGradient(0, scan - 36, 0, scan + 36);
    gradient.addColorStop(0, 'rgba(92, 214, 255, 0)');
    gradient.addColorStop(0.5, 'rgba(92, 214, 255, 0.14)');
    gradient.addColorStop(1, 'rgba(92, 214, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, scan - 36, width, 72);
    scan = scan > height + 36 ? -36 : scan + 0.55;
    requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize);
}

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const trainingType = document.querySelector('#training-type');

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

document.querySelectorAll('[data-program]').forEach((link) => {
  link.addEventListener('click', () => {
    trainingType.value = link.dataset.program;
  });
});

document.querySelector('#inquiry-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const body = [
    `Player name: ${form.elements.playerName.value}`,
    `Training interest: ${form.elements.trainingType.value}`,
    `Goals: ${form.elements.goals.value || 'Not provided'}`,
  ].join('\n');
  window.location.href = `mailto:?subject=${encodeURIComponent('Marathon>Race training inquiry')}&body=${encodeURIComponent(body)}`;
});
