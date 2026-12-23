export const empresa = {
  nombre: 'Ceatri',
  dominio: 'https://TU-DOMINIO.cl',
  whatsapp: '569XXXXXXXX',
  correo: 'ceatriauditorias@gmail.com',
  direccion: 'Los Carrera 161',
  ciudad: 'La Serena',
  region: 'Región de Coquimbo',
  horario: '',
  inicio: '2003-10-01',
  paleta: 'petroleo',
  probarPaletas: true,
};

export const porConfirmar = [
  'Número de WhatsApp',
  'Dominio definitivo',
  'Año de inicio (2003) y dirección (Los Carrera 161): salen de un directorio web',
  'Horario de atención',
  'Testimonios con nombre',
];

const anios = Math.floor((Date.now() - new Date(empresa.inicio)) / 31557600000);

export const cifras = [
  { valor: anios, texto: 'años trabajando en La Serena', desde: empresa.inicio },
  { valor: 3, texto: 'servicios en una misma oficina' },
  { valor: 15, texto: 'comunas de la región, con atención a distancia' },
];

export const testimonios = [];

export const paletas = [
  { id: 'petroleo', nombre: 'Petróleo', fondo: '#0F3442', acento: '#D9A12E' },
  { id: 'bosque', nombre: 'Bosque', fondo: '#17382B', acento: '#E8A071' },
  { id: 'tinta', nombre: 'Tinta', fondo: '#1B2450', acento: '#74D0C6' },
];

export const indicadores = {
  fecha: '2026-12-23',
  fechaTexto: '23 de diciembre',
  valores: [
    { id: 'uf', nombre: 'UF', entero: '41.614', decimal: '21' },
    { id: 'utm', nombre: 'UTM', entero: '72.802', decimal: '' },
    { id: 'dolar', nombre: 'Dólar', entero: '1.010', decimal: '87' },
  ],
};

export const hitos = [
  { cuando: '2003', titulo: 'Ceatri abre en La Serena', texto: 'Partimos con contabilidad y asesoría tributaria para empresas de la zona.' },
  { cuando: '2022', titulo: 'Cambia la ley de condominios', texto: 'La Ley 21.442 reemplaza la norma anterior y pide cuentas con respaldo ante el comité y la asamblea.' },
  { cuando: '2025', titulo: 'Se publica su reglamento', texto: 'Comités y administradores tienen reglas más claras, y más que ordenar.' },
  { cuando: 'Hoy', titulo: 'Tres servicios, una misma oficina', texto: 'Impuestos, condominios y pymes, en La Serena y a distancia en toda la región.' },
];

export const enlaceWhatsapp = (mensaje) => `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensaje)}`;
export const saludo = 'Hola Ceatri, vi su página y quiero hacer una consulta.';
