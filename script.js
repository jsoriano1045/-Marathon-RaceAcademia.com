const matrix = document.querySelector('#matrix');
if (matrix && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = matrix.getContext('2d');
  const glyphs = '0123456789';
  const fontSize = 16;
  let columns = [];

  const resize = () => {
    matrix.width = window.innerWidth;
    matrix.height = window.innerHeight;
    columns = Array.from({ length: Math.ceil(matrix.width / fontSize) }, () => Math.random() * matrix.height / fontSize);
  };

  const draw = () => {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, matrix.width, matrix.height);
    ctx.font = `${fontSize}px monospace`;
    columns.forEach((y, index) => {
      ctx.fillStyle = Math.random() > 0.92 ? '#d8ffc8' : '#39ff14';
      ctx.fillText(glyphs[Math.floor(Math.random() * glyphs.length)], index * fontSize, y * fontSize);
      columns[index] = y * fontSize > matrix.height && Math.random() > 0.975 ? 0 : y + 1;
    });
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
