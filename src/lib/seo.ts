/**
 * Structured data (schema.org JSON-LD) and metadata helpers.
 * Rule: every value here must already be visible on the site or in src/data / src/content.
 * Never add facts (founding date, ratings, social profiles…) that the site does not state.
 */
import site from '../data/site.json';
import studio from '../data/studio.json';

export const SITE_URL = 'https://www.basicshapes.co';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const abs = (path: string) => new URL(path, SITE_URL).href;

/** Organisation + WebSite: on every page, referenced by @id from page-level nodes. */
export function siteGraph(knowsAbout: string[] = []) {
  return [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: site.name,
      alternateName: 'BASICSHAPES™',
      url: `${SITE_URL}/`,
      logo: { '@type': 'ImageObject', url: abs('/media/brand/logo.png'), width: 512, height: 512 },
      image: abs('/media/brand/og-default.png'),
      description: site.offer,
      slogan: site.tagline,
      email: site.email,
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: `${site.studio.line1}, Phase III`,
          addressLocality: 'Gurugram',
          addressCountry: 'IN',
        },
        { '@type': 'PostalAddress', addressLocality: site.studio.usa, addressCountry: 'US' },
      ],
      knowsAbout: knowsAbout.length ? knowsAbout : undefined,
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: site.name,
      description: site.offer,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ];
}

export const personId = (name: string) => `${SITE_URL}/studio/#${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;

/** Team members as Person nodes (Studio page). */
export function teamGraph() {
  return studio.team.map((t) => ({
    '@type': 'Person',
    '@id': personId(t.name),
    name: t.name,
    jobTitle: t.role,
    image: t.photo ? abs(t.photo) : undefined,
    sameAs: t.linkedin ? [t.linkedin] : undefined,
    worksFor: { '@id': ORG_ID },
    homeLocation: { '@type': 'Place', name: t.location },
  }));
}

export type Crumb = { name: string; path: string };

export function breadcrumbs(crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(crumbs[crumbs.length - 1].path)}#breadcrumb`,
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

/** The page itself. type: WebPage | CollectionPage | AboutPage | ContactPage */
export function webPage(opts: { path: string; title: string; description: string; type?: string; image?: string; hasBreadcrumb?: boolean }) {
  const url = abs(opts.path);
  return {
    '@type': opts.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.title,
    description: opts.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    primaryImageOfPage: opts.image ? { '@type': 'ImageObject', url: abs(opts.image) } : undefined,
    breadcrumb: opts.hasBreadcrumb ? { '@id': `${url}#breadcrumb` } : undefined,
  };
}

/** Placeholder copy is written in [ square brackets ] — never put it in metadata. */
export const isPlaceholder = (s?: string) => !s || /^\s*\[/.test(s);

/** Clip text to meta-description length: end on a full sentence when one fits (≥ 100 chars), else on a word. */
export function clip(text: string, max = 158) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sentence = cut.lastIndexOf('. ');
  if (sentence >= 100) return cut.slice(0, sentence + 1);
  const word = cut.slice(0, max - 1);
  return word.slice(0, word.lastIndexOf(' ')).replace(/[,;:—–-]+$/, '') + '…';
}

/** True when two sentences say the same thing (word overlap ≥ 60%, ignoring word endings). */
export function similar(a: string, b: string) {
  const words = (s: string) => new Set(s.toLowerCase().match(/[a-z0-9]+/g)?.map((w) => w.slice(0, 5)) ?? []);
  const A = words(a), B = words(b);
  const shared = [...A].filter((w) => B.has(w)).length;
  return shared / Math.min(A.size, B.size) >= 0.6;
}

/** Case-study description: line + overview, without placeholders or repeats. */
export function caseDescription(d: { client: string; line: string; overview: string; status: string }) {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const lead = norm(d.line).startsWith(norm(d.client)) ? `${d.line}.` : `${d.client}: ${d.line}.`;
  const overview = isPlaceholder(d.overview) || similar(d.line, d.overview) ? '' : d.overview;
  const status = d.status === 'in-progress' ? 'Case study in progress.' : '';
  return clip([lead, overview, status].filter(Boolean).join(' '));
}
