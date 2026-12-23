import { $, $$, quieto } from './util.js';

export const iniciarPestanas = (alElegir) => {
  const tabs = $$('[role=tab]');
  if (!tabs.length) return;
  const activar = (tab, foco) => {
    tabs.forEach((t) => {
      const activa = t === tab;
      t.setAttribute('aria-selected', activa);
      t.tabIndex = activa ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).toggleAttribute('data-oculto', !activa);
    });
    if (foco) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      activar(tab);
      alElegir(tab.dataset.servicio);
      const panel = $('#' + tab.getAttribute('aria-controls'));
      const lista = tab.closest('[role=tablist]').getBoundingClientRect();
      const falta = panel.parentElement.getBoundingClientRect().top - lista.bottom - 24;
      if (innerWidth < 1024 && falta < -8) scrollBy({ top: falta, behavior: quieto ? 'auto' : 'smooth' });
    });
    tab.addEventListener('keydown', (e) => {
      const destino = {
        ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1,
      }[e.key];
      if (destino === undefined) return;
      e.preventDefault();
      const siguiente = tabs[(destino + tabs.length) % tabs.length];
      activar(siguiente, true);
      alElegir(siguiente.dataset.servicio);
    });
  });
  activar(tabs[0]);
};
