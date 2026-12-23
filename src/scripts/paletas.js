import { $, $$ } from './util.js';

export const iniciarPaletas = () => {
  const opciones = $$('[data-paleta-opcion]');
  if (!opciones.length) return;
  const recordar = (valor) => {
    try {
      if (valor) localStorage.setItem('ceatri-paleta', valor);
      return localStorage.getItem('ceatri-paleta');
    } catch {
      return null;
    }
  };
  const aplicar = (nombre) => {
    const elegida = opciones.find((o) => o.dataset.paletaOpcion === nombre) || opciones[0];
    document.documentElement.dataset.paleta = elegida.dataset.paletaOpcion;
    $('meta[name=theme-color]').content = elegida.dataset.tema;
    opciones.forEach((o) => o.setAttribute('aria-pressed', o === elegida));
  };
  opciones.forEach((o) => o.addEventListener('click', () => {
    aplicar(o.dataset.paletaOpcion);
    recordar(o.dataset.paletaOpcion);
  }));
  aplicar(new URLSearchParams(location.search).get('paleta') || recordar() || document.documentElement.dataset.paleta);
};
