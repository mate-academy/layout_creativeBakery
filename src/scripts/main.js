'use strict';

const themeButtons = document.querySelectorAll('[data-theme-toggle]');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const nextTheme = theme === 'blue' ? 'pink' : 'blue';
  const nextLabel = `${nextTheme === 'blue' ? 'Blue' : 'Pink'} theme`;

  themeButtons.forEach((button) => {
    button.textContent = nextLabel;
    button.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
  });
}

const savedTheme = localStorage.getItem('creative-bakery-theme');
setTheme(savedTheme === 'blue' ? 'blue' : 'pink');

themeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const nextTheme =
      document.documentElement.dataset.theme === 'blue' ? 'pink' : 'blue';

    localStorage.setItem('creative-bakery-theme', nextTheme);
    setTheme(nextTheme);
  });
});
