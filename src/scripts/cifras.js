import { $, quieto } from './util.js';

export const iniciarCifras = () => {
  const escritorio = matchMedia('(min-width: 1024px)');
  if (!escritorio.matches) {
    escritorio.addEventListener('change', iniciarCifras, { once: true });
    return;
  }
  const lienzo = $('#cifras');
  if (!lienzo) return;
  const zona = $('#cifras-zona');
  const boton = $('#cifras-pausa');
  const ctx = lienzo.getContext('2d');
  const COLUMNAS = 27;
  const FILAS = 25;
  const azar = (a, b) => a + Math.random() * (b - a);
  const digito = () => (Math.random() * 10 | 0).toString();

  const trazos = {
    barras: (c, acento) => {
      [6, 10, 9, 15, 21].forEach((alto, i) => {
        if ((i === 4) === acento) c.fillRect(1 + i * 5.2, 23 - alto, 4, alto);
      });
      if (!acento) c.fillRect(0, 24, 27, 1);
    },
    balanza: (c, acento) => {
      if (acento) {
        [5, 22].forEach((x) => {
          c.beginPath();
          c.arc(x, 14, 4.6, 0, Math.PI);
          c.fill();
        });
        return;
      }
      c.fillRect(12.5, 1, 2, 21);
      c.fillRect(4, 4, 19, 2);
      c.fillRect(7, 22, 13, 2);
      [5, 22].forEach((x) => {
        c.beginPath();
        c.moveTo(x, 5);
        c.lineTo(x - 4.2, 13.5);
        c.moveTo(x, 5);
        c.lineTo(x + 4.2, 13.5);
        c.stroke();
      });
    },
    peso: (c, acento) => {
      if (acento) {
        c.fillRect(12.5, 0, 2, 3.4);
        c.fillRect(12.5, 21.6, 2, 3.4);
        return;
      }
      c.lineWidth = 3;
      c.beginPath();
      c.moveTo(20.5, 7.5);
      c.bezierCurveTo(19, 2.8, 6.5, 2.6, 6.5, 8);
      c.bezierCurveTo(6.5, 13.6, 20.8, 11.2, 20.8, 17);
      c.bezierCurveTo(20.8, 22.6, 7.5, 22.4, 6, 17.2);
      c.stroke();
    },
    visto: (c, acento) => {
      if (acento) {
        c.lineWidth = 3.4;
        c.beginPath();
        c.moveTo(7.5, 12.5);
        c.lineTo(12.5, 17.5);
        c.lineTo(23, 5.5);
        c.stroke();
        return;
      }
      c.lineWidth = 2.4;
      c.beginPath();
      c.arc(12.5, 12.5, 11, -0.95, 0.35, true);
      c.stroke();
    },
  };

  const muestrear = (trazo) => {
    const escala = 8;
    const capa = document.createElement('canvas');
    capa.width = COLUMNAS * escala;
    capa.height = FILAS * escala;
    const c = capa.getContext('2d', { willReadFrequently: true });
    const celdas = new Map();
    [false, true].forEach((acento) => {
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, capa.width, capa.height);
      c.scale(escala, escala);
      c.lineWidth = 1.2;
      c.lineCap = 'butt';
      trazo(c, acento);
      const { data } = c.getImageData(0, 0, capa.width, capa.height);
      for (let y = 0; y < FILAS; y += 1) {
        for (let x = 0; x < COLUMNAS; x += 1) {
          const px = ((y + 0.5) * escala | 0) * capa.width + ((x + 0.5) * escala | 0);
          if (data[px * 4 + 3] > 110) celdas.set(y * COLUMNAS + x, { x, y, acento });
        }
      }
    });
    return [...celdas.values()];
  };

  const figuras = Object.values(trazos).map(muestrear);
  const secuencia = [null, ...figuras];
  const total = Math.max(...figuras.map((f) => f.length)) + 46;
  const particulas = Array.from({ length: total }, () => ({
    u: Math.random(), v: Math.random(), fase: azar(0, 6.3), ritmo: azar(0.25, 0.7), digito: digito(), cambio: azar(0, 900),
    x: 0, y: 0, ox: 0, oy: 0, desvio: azar(-1, 1), demora: 0, celda: null, brillo: 0, brilloInicial: 0, acento: false,
  }));

  let ancho = 0;
  let alto = 0;
  let marco = { x: 0, y: 0, celda: 10 };
  let suelto = { x: 0, y: 0, w: 0, h: 0 };
  let colores = {};
  let reloj = 0;
  let desde = 0;
  let paso = 0;
  let puntero = null;

  const leerColores = () => {
    const estilo = getComputedStyle(document.documentElement);
    const leer = (n) => `rgb(${estilo.getPropertyValue(n).trim().split(/\s+/).join(',')})`;
    colores = { claro: leer('--marfil'), acento: leer('--ocre') };
  };

  const medir = () => {
    const escala = Math.min(devicePixelRatio || 1, 2);
    const caja = lienzo.getBoundingClientRect();
    const z = zona.getBoundingClientRect();
    ancho = caja.width;
    alto = caja.height;
    lienzo.width = ancho * escala;
    lienzo.height = alto * escala;
    ctx.setTransform(escala, 0, 0, escala, 0, 0);
    const celda = Math.min(z.width / COLUMNAS, z.height / FILAS);
    marco = {
      celda,
      x: z.left - caja.left + (z.width - celda * COLUMNAS) / 2,
      y: z.top - caja.top + (z.height - celda * FILAS) / 2,
    };
    const lateral = ancho >= 1024;
    suelto = lateral
      ? { x: z.left - caja.left - 10, y: 84, w: ancho - (z.left - caja.left) + 10, h: z.bottom - caja.top - 50 }
      : { x: 0, y: z.top - caja.top - 10, w: ancho, h: z.height + 40 };
    ctx.font = `600 ${Math.max(celda * 0.98, 11)}px Inter, system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
  };

  const destino = (p) => (p.celda
    ? [marco.x + (p.celda.x + 0.5) * marco.celda, marco.y + (p.celda.y + 0.5) * marco.celda]
    : [
      suelto.x + p.u * suelto.w + Math.sin(reloj / 1000 * p.ritmo + p.fase) * 22,
      suelto.y + p.v * suelto.h + Math.cos(reloj / 1000 * p.ritmo * 0.8 + p.fase) * 18,
    ]);

  const formar = (figura) => {
    desde = reloj;
    const mezcla = [...particulas].sort(() => Math.random() - 0.5);
    mezcla.forEach((p, i) => {
      p.ox = p.x;
      p.oy = p.y;
      p.brilloInicial = p.brillo;
      p.celda = figura ? figura[i] || null : null;
      p.demora = p.celda ? (p.celda.x / COLUMNAS) * 550 + azar(0, 260) : azar(0, 500);
    });
  };

  const pintar = (dt) => {
    ctx.clearRect(0, 0, ancho, alto);
    particulas.forEach((p) => {
      const t = Math.min(Math.max((reloj - desde - p.demora) / 1150, 0), 1);
      const e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      const [dx, dy] = destino(p);
      const arco = Math.sin(Math.PI * e) * 46 * p.desvio;
      p.x = p.ox + (dx - p.ox) * e + arco;
      p.y = p.oy + (dy - p.oy) * e - arco * 0.6;
      p.brillo = p.brilloInicial + ((p.celda ? 1 : secuencia[paso] ? 0.13 : 0.34) - p.brilloInicial) * e;
      if (e > 0.5) p.acento = Boolean(p.celda && p.celda.acento);
      p.cambio -= dt;
      if (p.cambio < 0) {
        p.digito = digito();
        p.cambio = t < 1 && t > 0 ? 90 : azar(700, 4200);
      }
      let { x, y } = p;
      if (puntero) {
        const lx = x - puntero.x;
        const ly = y - puntero.y;
        const d = Math.hypot(lx, ly) || 1;
        if (d < 90) {
          const f = (1 - d / 90) ** 2 * 34;
          x += (lx / d) * f;
          y += (ly / d) * f;
        }
      }
      ctx.globalAlpha = p.brillo;
      ctx.fillStyle = p.acento ? colores.acento : colores.claro;
      ctx.fillText(p.digito, x, y);
    });
    ctx.globalAlpha = 1;
  };

  const colocar = () => particulas.forEach((p) => {
    [p.x, p.y] = destino(p);
    p.ox = p.x;
    p.oy = p.y;
  });

  leerColores();
  medir();
  colocar();
  const fija = quieto || !('IntersectionObserver' in window);
  const estatica = () => {
    formar(figuras[1]);
    particulas.forEach((p) => { p.demora = -2000; });
    pintar(0);
  };
  if (fija) estatica();
  document.fonts?.ready.then(() => { medir(); if (fija) estatica(); });
  new MutationObserver(() => { leerColores(); pintar(0); }).observe(document.documentElement, { attributeFilter: ['data-paleta'] });
  addEventListener('resize', () => { medir(); if (fija) estatica(); else pintar(0); });
  if (fija) return;

  let pausada = false;
  let visible = false;
  let cuadro = 0;
  let antes = 0;
  const duracion = () => (secuencia[paso] ? 4600 : 1900);
  const girar = (ahora) => {
    const dt = Math.min(ahora - antes, 50);
    antes = ahora;
    reloj += dt;
    if (reloj - desde > duracion()) {
      paso = (paso + 1) % secuencia.length;
      formar(secuencia[paso]);
    }
    pintar(dt);
    cuadro = requestAnimationFrame(girar);
  };
  const actualizar = () => {
    cancelAnimationFrame(cuadro);
    cuadro = 0;
    if (pausada || !visible) return;
    antes = performance.now();
    cuadro = requestAnimationFrame(girar);
  };
  formar(null);
  boton.hidden = false;
  boton.addEventListener('click', () => {
    pausada = !pausada;
    boton.setAttribute('aria-label', pausada ? 'Reanudar animación' : 'Pausar animación');
    $('[data-icono]', boton).setAttribute('d', pausada ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z');
    actualizar();
  });
  if (matchMedia('(hover: hover)').matches) {
    const seccion = $('#inicio');
    seccion.addEventListener('pointermove', (e) => {
      const caja = lienzo.getBoundingClientRect();
      puntero = { x: e.clientX - caja.left, y: e.clientY - caja.top };
    });
    seccion.addEventListener('pointerleave', () => { puntero = null; });
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    actualizar();
  }, { threshold: 0.05 }).observe(zona);
};
