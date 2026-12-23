import { $$, alVer, quieto } from './util.js';

export const iniciarContadores = () => {
  const contar = (el) => {
    const desde = el.dataset.desde;
    if (desde) el.textContent = Math.floor((Date.now() - new Date(desde)) / 31557600000);
    const meta = Number(el.textContent);
    if (!el.textContent.trim() || !Number.isFinite(meta) || quieto) return;
    const inicio = performance.now();
    const paso = (ahora) => {
      const t = Math.min((ahora - inicio) / 1600, 1);
      el.textContent = Math.round(meta * (1 - (1 - t) ** 4));
      if (t < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  };
  alVer($$('[data-contador]'), contar, { threshold: 0.6 });
};
