import { $ } from './util.js';
import { URGENTE, preguntasServicio as servicios } from '../datos/formulario.js';
import { empresa, saludo } from '../datos/empresa.js';

export const iniciarAsistente = () => {
  const form = $('#asistente-form');
  const campos = $('#asistente-campos');
  const resumen = $('#asistente-resumen');
  const enviar = $('#asistente-enviar');
  const respuestas = { tributaria: {}, condominio: {}, pyme: {}, otro: {} };

  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  };
  const limpio = (v) => v.trim().replace(/[*_~`]/g, '').replace(/\s+/g, ' ');

  const actualizar = () => {
    const servicio = servicios[form.servicio.value];
    const propias = servicio ? servicio.preguntas.map(([clave]) => [clave, respuestas[form.servicio.value][clave]]) : [];
    const pares = [
      ['Servicio', servicio?.nombre],
      ...propias,
      ['Para cuándo', form.plazo.value],
      ['Nombre', limpio(form.nombre.value)],
      ['Comuna', form.comuna.value],
      ['Detalle', limpio(form.detalle.value)],
    ];
    const filas = pares.filter(([, v]) => v);
    const faltan = servicio ? pares.filter(([k, v]) => !v && k !== 'Detalle').map(([k]) => (k === 'Necesita' ? 'qué necesita' : k.toLowerCase())) : [];
    resumen.replaceChildren(...(filas.length ? filas.map(([k, v]) => {
      const fila = crear('div', 'grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 text-base leading-snug');
      fila.append(crear('dt', 'text-ocre', k), crear('dd', 'min-w-0 break-words font-semibold', v));
      return fila;
    }) : [crear('div', 'py-3', saludo)]));
    const urgente = form.plazo.value === URGENTE ? 'URGENTE - ' : '';
    const lineas = [`*${urgente}Consulta desde la web*`, ...filas.map(([k, v]) => `*${k}:* ${v}`)];
    if (faltan.length) lineas.push(`_Por conversar: ${faltan.join(', ')}_`);
    enviar.href = `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(filas.length ? lineas.join('\n') : saludo)}`;
  };

  const mostrarCampos = () => {
    const id = form.servicio.value;
    const molde = form.plazo;
    campos.replaceChildren(...(servicios[id]?.preguntas || []).map(([clave, texto, opciones], i) => {
      const caja = crear('div', `paso-entra flex flex-col justify-end${i === 0 ? ' sm:col-span-2' : ''}`);
      const rotulo = crear('label', 'block font-semibold text-petroleo', texto);
      const lista = crear('select', 'campo');
      lista.id = `campo-${i}`;
      rotulo.htmlFor = lista.id;
      lista.append(new Option('Sin responder', ''), ...opciones.map((o) => new Option(o, o)));
      lista.value = respuestas[id][clave] || '';
      lista.addEventListener('change', () => { respuestas[id][clave] = lista.value; });
      caja.append(rotulo, lista);
      return caja;
    }));
  };

  form.addEventListener('change', (e) => {
    if (e.target.name === 'servicio') mostrarCampos();
    actualizar();
  });
  form.addEventListener('input', actualizar);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    enviar.click();
  });
  mostrarCampos();
  actualizar();
  return (servicio) => {
    form.servicio.value = servicio;
    mostrarCampos();
    actualizar();
  };
};
