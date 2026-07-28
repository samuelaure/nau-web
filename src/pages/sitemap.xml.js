/* Sitemap generado en build: la portada, /consulta, /contacto y las ocho
   páginas de servicio de la Capa 1 (ver
   docs/TEMP-Instrucciones-Dev-Servicios-y-Connect.md). Las legales quedan
   fuera a propósito (van con noindex). Las páginas de industria
   (niche/goal) y /ofertas se retiraron el 25 de julio de 2026; cuando
   vuelvan, se añaden aquí igual que antes. */

import { brand } from '../data/site.js';

export function GET() {
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    { loc: '/', priority: '1.0', freq: 'weekly' },
    { loc: '/consulta/', priority: '0.9', freq: 'weekly' },
    { loc: '/contacto/', priority: '0.7', freq: 'monthly' },
    { loc: '/automatizacion/', priority: '0.8', freq: 'monthly' },
    { loc: '/web/', priority: '0.8', freq: 'monthly' },
    { loc: '/seo-local/', priority: '0.8', freq: 'monthly' },
    { loc: '/migracion-de-plataforma/', priority: '0.8', freq: 'monthly' },
    { loc: '/redes/', priority: '0.8', freq: 'monthly' },
    { loc: '/mantenimiento/', priority: '0.8', freq: 'monthly' },
    { loc: '/consultas/', priority: '0.8', freq: 'monthly' },
    { loc: '/whitelabel/', priority: '0.6', freq: 'monthly' },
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
