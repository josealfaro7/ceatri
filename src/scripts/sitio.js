import { $$, alVer } from './util.js';
import { iniciarAsistente } from './asistente.js';
import { iniciarCifras } from './cifras.js';
import { iniciarContadores } from './contadores.js';
import { iniciarFlotante } from './flotante.js';
import { iniciarIndicadores } from './indicadores.js';
import { iniciarMenu } from './menu.js';
import { iniciarPaletas } from './paletas.js';
import { iniciarPestanas } from './pestanas.js';

iniciarPaletas();
iniciarIndicadores();
iniciarMenu();
iniciarContadores();
iniciarCifras();
const elegirServicio = document.querySelector('#asistente-form') ? iniciarAsistente() : () => {};
iniciarPestanas(elegirServicio);
if (document.querySelector('#flotante')) iniciarFlotante();
alVer($$('.riel, .hito, .faro'), (el) => el.classList.add('visto'), { rootMargin: '0px 0px -12% 0px' });
