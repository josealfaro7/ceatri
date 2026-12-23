import { empresa } from './empresa.js';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const ruta = (camino) => `${base}${camino}`;
export const absoluta = (camino, sitio) => new URL(ruta(camino), sitio).href;
export const esVistaPrevia = base !== '' || empresa.dominio.includes('TU-DOMINIO');
