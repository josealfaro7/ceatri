import { $ } from './util.js';

export const iniciarFlotante = () => {
  const flotante = $('#flotante');
  if (!('IntersectionObserver' in window)) return;
  const zonas = [$('#inicio'), $('#asistente'), $('footer')].filter(Boolean);
  const visibles = new Set([zonas[0]]);
  const io = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => visibles[e.isIntersecting ? 'add' : 'delete'](e.target));
    flotante.toggleAttribute('data-oculto', visibles.size > 0);
    $('#paletas')?.classList.toggle('max-lg:invisible', visibles.has($('#asistente')));
  });
  zonas.forEach((z) => io.observe(z));
};
