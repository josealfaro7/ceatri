import { absoluta } from '../datos/rutas.js';

export const GET = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluta('/sitemap-index.xml', site)}\n`);
