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
