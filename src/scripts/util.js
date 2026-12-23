export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const alVer = (elementos, accion, opciones) => {
  if (!('IntersectionObserver' in window)) return elementos.forEach(accion);
  const io = new IntersectionObserver((entradas) => {
    entradas.filter((e) => e.isIntersecting).forEach((e) => {
      io.unobserve(e.target);
      accion(e.target);
    });
  }, opciones);
  elementos.forEach((e) => io.observe(e));
};
