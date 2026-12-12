/**
 * /sitemap.xml — every indexable page. Built from the content collections, so new case studies
 * appear automatically. Utility pages (404, /contact/thanks/) are excluded: they are noindex.
 * No <lastmod>: we only add it when it can be accurate (e.g. from a content field).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const STATIC = ['/', '/work/', '/services/', '/approach/', '/studio/', '/contact/'];

export const GET: APIRoute = async ({ site }) => {
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const paths = [...STATIC, ...work.map((w) => `/work/${w.id}/`)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
