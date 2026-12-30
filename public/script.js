const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const oberta = nav.classList.toggle('nav--oberta');
    toggle.setAttribute('aria-expanded', String(oberta));
    toggle.setAttribute('aria-label', oberta ? 'Tanca el menú' : 'Obre el menú');
  });

  nav.querySelectorAll('a').forEach((enllaç) => {
    enllaç.addEventListener('click', () => {
      nav.classList.remove('nav--oberta');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const any = document.querySelector('#any');
if (any) any.textContent = String(new Date().getFullYear());
