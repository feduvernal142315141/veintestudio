import { topics, topicPath } from '../data/pages';

const site = 'https://www.veintestudio.com';
const today = '2026-12-17';

// One entry per language version, each listing its alternates.
export function GET() {
  const pairs: [string, string][] = [['/', '/en/'], ...topics.map((t): [string, string] => [topicPath(t, 'es'), topicPath(t, 'en')])];
  const entry = (loc: string, es: string, en: string, priority: string) =>
    `  <url>\n    <loc>${site}${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${priority}</priority>\n` +
    `    <xhtml:link rel="alternate" hreflang="es" href="${site}${es}" />\n    <xhtml:link rel="alternate" hreflang="en" href="${site}${en}" />\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${site}${es}" />\n  </url>`;
  const body = pairs.flatMap(([es, en], i) => [entry(es, es, en, i === 0 ? '1.0' : '0.8'), entry(en, es, en, i === 0 ? '1.0' : '0.8')]).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
