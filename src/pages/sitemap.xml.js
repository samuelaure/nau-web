/* Sitemap generado en build: la portada, /consulta y /contacto.
   Las legales quedan fuera a propósito (van con noindex). Las páginas de
   industria (niche/goal) y /ofertas se retiraron el 25 de julio de 2026;
   cuando vuelvan, se añaden aquí igual que antes. */

import { brand } from '../data/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    { loc: '/', priority: '1.0', freq: 'weekly' },
    { loc: '/consulta/', priority: '0.9', freq: 'weekly' },
    { loc: '/contacto/', priority: '0.7', freq: 'monthly' },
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
