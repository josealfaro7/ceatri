import { empresa, porConfirmar } from '../src/datos/empresa.js';

const errores = [];
if (!/^569\d{8}$/.test(empresa.whatsapp)) errores.push('whatsapp: debe ser 569 y 8 dígitos, sin + ni espacios');
if (empresa.dominio.includes('TU-DOMINIO')) errores.push('dominio: falta el dominio definitivo');
if (empresa.probarPaletas) errores.push('probarPaletas: cambiar a false para esconder el selector de colores');
if (porConfirmar.length) errores.push(`porConfirmar: quedan datos sin confirmar con el cliente\n    - ${porConfirmar.join('\n    - ')}`);

if (errores.length) {
  console.error(`\nTodavía no se puede publicar. Corrija src/datos/empresa.js:\n\n  ${errores.join('\n  ')}\n`);
  process.exit(1);
}
console.log('Todo listo para publicar.');
