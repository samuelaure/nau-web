/* Sitemap generado en build: la portada, /consulta, /ofertas y las 12
   combinaciones. Las legales quedan fuera a propósito (van con noindex).

   Mientras LAUNCH_MINIMAL esté activo, /ofertas y las combinaciones también
   llevan noindex (ver [niche]/[goal].astro y ofertas.astro), así que aquí no
   se emiten: no tiene sentido anunciarle a Google URLs marcadas para no
   indexar. / y /consulta son contenido terminado en cualquier caso. Revertir
   es automático en cuanto LAUNCH_MINIMAL vuelva a `false`. */

import { allCombos } from '../lib/resolve.js';
import { brand, LAUNCH_MINIMAL } from '../data/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    { loc: '/', priority: '1.0', freq: 'weekly' },
    { loc: '/consulta/', priority: '0.9', freq: 'weekly' },
    ...(LAUNCH_MINIMAL
      ? []
      : [
          { loc: '/ofertas/', priority: '0.8', freq: 'monthly' },
          ...allCombos().map(({ niche, goal }) => ({
            loc: `/${niche.id}/${goal.id}/`,
            priority: '0.9',
            freq: 'monthly',
          })),
        ]),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${brand.url}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
