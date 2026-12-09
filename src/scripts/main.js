'use strict';

const nav = document.querySelector('.nav');
const burger = document.querySelector('.header__burger');
const close = document.querySelector('.nav__close');

function setMenu(isOpen) {
  nav.classList.toggle('nav--open', isOpen);
  document.body.classList.toggle('page--locked', isOpen);
}

burger.addEventListener('click', () => setMenu(true));
close.addEventListener('click', () => setMenu(false));

nav.addEventListener('click', (event) => {
  if (event.target.closest('.nav__link')) {
    setMenu(false);
  }
});
