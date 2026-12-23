import { $, $$ } from './util.js';

export const iniciarIndicadores = async () => {
  const barra = $('#indicadores');
  const fecha = (f) => new Date(f).toLocaleDateString('es-CL', { day: 'numeric', month: 'long', timeZone: 'America/Santiago' });
  const pintar = (datos) => {
    $$('[data-indicador]', barra).forEach((el) => {
      const [entero, decimal] = datos[el.dataset.indicador].valor.toFixed(2).split('.');
      el.textContent = '$' + entero.replace(/\B(?=(\d{3})+$)/g, '.');
      if (decimal === '00') return;
      const resto = document.createElement('span');
      resto.className = 'hidden sm:inline';
      resto.textContent = ',' + decimal;
      el.append(resto);
    });
    $('[data-fecha]', barra).textContent = fecha(datos.uf.fecha);
  };
  try {
    const control = new AbortController();
    setTimeout(() => control.abort(), 6000);
    const respuesta = await fetch('https://mindicador.cl/api', { signal: control.signal });
    if (!respuesta.ok) throw new Error(respuesta.status);
    const datos = await respuesta.json();
    if (!['uf', 'utm', 'dolar'].every((k) => Number.isFinite(datos[k]?.valor))) throw new Error('formato');
    pintar(datos);
  } catch {
    const dias = (Date.now() - new Date(barra.dataset.respaldo)) / 86400000;
    if (dias < 3) return;
    const enlace = document.createElement('a');
    enlace.href = 'https://www.bcentral.cl/inicio';
    enlace.target = '_blank';
    enlace.rel = 'noopener';
    enlace.className = 'flex min-h-12 items-center underline underline-offset-4';
    enlace.textContent = 'Ver UF, UTM y dólar de hoy';
    barra.replaceChildren(enlace);
  }
};
