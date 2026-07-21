/* Sitemap generado en build: la portada, /ofertas y las 12 combinaciones.
   Las legales quedan fuera a propósito (van con noindex). */

import { allCombos } from '../lib/resolve.js';
import { brand } from '../data/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    { loc: '/', priority: '1.0', freq: 'weekly' },
    { loc: '/ofertas/', priority: '0.8', freq: 'monthly' },
    ...allCombos().map(({ niche, goal }) => ({
      loc: `/${niche.id}/${goal.id}/`,
      priority: '0.9',
      freq: 'monthly',
    })),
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
