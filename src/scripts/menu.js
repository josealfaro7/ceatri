import { $ } from './util.js';

export const iniciarMenu = () => {
  const boton = $('#menu-boton');
  const menu = $('#menu');
  const abrir = (si) => {
    boton.setAttribute('aria-expanded', si);
    boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('hidden', !si);
  };
  const abierto = () => boton.getAttribute('aria-expanded') === 'true';
  boton.addEventListener('click', () => abrir(!abierto()));
  menu.addEventListener('click', (e) => e.target.closest('a') && abrir(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && abierto()) {
      abrir(false);
      boton.focus();
    }
  });
  document.addEventListener('click', (e) => !e.target.closest('header') && abierto() && abrir(false));
};
