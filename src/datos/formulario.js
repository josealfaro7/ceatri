export const URGENTE = 'Urgente, esta semana';

export const plazos = [URGENTE, 'Este mes', 'Más adelante', 'Solo quiero cotizar'];

export const comunas = ['La Serena', 'Coquimbo', 'Andacollo', 'Canela', 'Combarbalá', 'Illapel', 'La Higuera', 'Los Vilos', 'Monte Patria', 'Ovalle', 'Paihuano', 'Punitaqui', 'Río Hurtado', 'Salamanca', 'Vicuña', 'Otra región'];

export const temas = [
  { id: 'tributaria', titulo: 'Mis impuestos', nota: 'Revisión, deudas o cartas del SII' },
  { id: 'condominio', titulo: 'Mi condominio', nota: 'Cuentas, respaldos y asambleas' },
  { id: 'pyme', titulo: 'Mi empresa', nota: 'Contabilidad, sueldos y contratos' },
  { id: 'otro', titulo: 'No estoy seguro', nota: 'Cuéntenos y le orientamos' },
];

export const preguntasServicio = {
  tributaria: {
    nombre: 'Auditoría tributaria',
    preguntas: [
      ['Necesita', '¿Qué necesita?', ['Me llegó una carta del SII', 'Tengo declaraciones atrasadas', 'Tengo una deuda o multa', 'Quiero revisar que todo esté bien']],
      ['Cliente', '¿Es por una empresa o por usted?', ['Empresa', 'Persona con boletas', 'Las dos']],
      ['Período', '¿Cuánto tiempo habría que revisar?', ['Solo este año', 'De 2 a 3 años', 'Más de 3 años', 'No sé']],
    ],
  },
  condominio: {
    nombre: 'Auditoría de condominio',
    preguntas: [
      ['Necesita', '¿Qué necesita el condominio?', ['Auditar las cuentas', 'Preparar la asamblea', 'El administrador no muestra las cuentas', 'Contabilidad todos los meses']],
      ['Unidades', '¿Cuántas unidades tiene?', ['Hasta 30', 'De 31 a 80', 'De 81 a 150', 'Más de 150', 'No sé']],
      ['Rol', '¿Cuál es su rol?', ['Del comité', 'Administrador', 'Copropietario', 'Arrendatario']],
    ],
  },
  pyme: {
    nombre: 'Contabilidad pyme',
    preguntas: [
      ['Necesita', '¿Qué necesita su empresa?', ['Contabilidad todos los meses', 'Sueldos y contratos', 'Cambiarme de contador', 'Empezar una empresa']],
      ['Trabajadores', '¿Cuántas personas trabajan con contrato?', ['Ninguna', 'De 1 a 5', 'De 6 a 20', 'Más de 20']],
      ['Documentos al mes', '¿Cuántas facturas y boletas al mes?', ['Hasta 30', 'De 31 a 100', 'Más de 100', 'No sé']],
    ],
  },
  otro: { nombre: 'No está seguro, necesita orientación', preguntas: [] },
};
