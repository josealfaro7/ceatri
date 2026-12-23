# Ceatri: sitio web

Sitio de Ceatri, oficina de contabilidad y auditoría en La Serena. Portada y una página por servicio, hechas con Astro y Tailwind CSS. El contacto va directo a WhatsApp.

## Verlo en el computador

Doble clic en `Ver pagina.bat`. La primera vez instala lo necesario y después abre http://localhost:4321.

O desde la terminal:

```
npm install
npm run dev
```

Necesita Node 22.23.4 o superior.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| WhatsApp, dominio, dirección, horario, cifras, hitos, testimonios, paleta | `src/datos/empresa.js` |
| Textos, listas y preguntas de cada servicio | `src/datos/servicios.js` |
| Preguntas del formulario de WhatsApp | `src/datos/formulario.js` |
| Colores de las tres paletas | `src/estilos/global.css` |
| Titular de la portada | `src/componentes/Portada.astro` |

Agregar un servicio en `servicios.js` crea su página, su enlace en el menú y su dirección en el mapa del sitio. Para que también tenga preguntas propias en el formulario, agregue su `id` en `formulario.js`.

## Páginas

- `/`
- `/auditoria-tributaria-la-serena/`
- `/auditoria-condominios-la-serena/`
- `/contabilidad-pymes-la-serena/`

## Respaldo

La carpeta `respaldo` guarda las versiones anteriores en HTML. La última antes de Astro es `ceatri-final-vista-v4.html`. No se publica.

## Pendiente antes de publicar

- [ ] Número de WhatsApp
- [ ] Dominio definitivo
- [ ] Confirmar inicio en 2003 y dirección Los Carrera 161 (salen de un directorio web)
- [ ] Horario de atención
- [ ] Testimonios con nombre
- [ ] Logo original (el actual está redibujado desde la maqueta)
- [ ] Que Ceatri revise los textos de cada servicio
- [ ] Elegir paleta y poner `probarPaletas: false`

`npm run revisar` avisa si falta algo. Al confirmar un dato, bórrelo de la lista `porConfirmar` en `empresa.js`.

## Repositorio y vista previa

- Código: https://github.com/josealfaro7/ceatri
- Vista previa: https://josealfaro7.github.io/ceatri/

Cada cambio en la rama `main` actualiza la vista previa en un par de minutos. La vista previa le pide a los buscadores que no la muestren. La carpeta `respaldo` no se sube.

## Publicar en el dominio final

`npm run publicar` revisa los pendientes y deja el sitio en la carpeta `dist`, que se sube a un hosting gratuito que permita uso comercial, como Cloudflare Pages.

- Comando de compilación: `npm run build`
- Carpeta de salida: `dist`
- Versión de Node: 22.23.4 o superior

El plan gratuito de Vercel no permite sitios de empresas.
