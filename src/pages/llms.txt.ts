/**
 * /llms.txt — a plain-text map of the site for AI assistants (llmstxt.org proposal).
 * Optional and not a ranking signal. Built only from content already on the site, so it cannot drift.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import site from '../data/site.json';
import studio from '../data/studio.json';
import approach from '../data/approach.json';
import { isPlaceholder, similar } from '../lib/seo';

export const GET: APIRoute = async ({ site: base }) => {
  const u = (p: string) => new URL(p, base).href;
  const work = (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);
  const services = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.offer} ${site.locations.replace('|', 'and')}: studio at ${site.studio.line1}, ${site.studio.line2}, and in ${site.studio.usa}, USA.`,
    '',
    `${studio.statement} ${site.principle}`,
    '',
    '## Pages',
    `- [Home](${u('/')}): ${site.tagline}`,
    `- [Work](${u('/work/')}): selected case studies`,
    `- [What We Do](${u('/services/')}): ${services.map((s) => s.data.name).join(', ')}`,
    `- [How We Work](${u('/approach/')}): ${approach.intro}`,
    `- [Studio](${u('/studio/')}): team, clients and careers`,
    `- [Contact](${u('/contact/')}): start a project or book a 30-min call (${site.calUrl})`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.data.name}](${u(`/services/#${s.data.anchor}`)}): ${s.data.summary}`),
    '',
    '## Case studies',
    ...work.map((w) => `- [${w.data.client} — ${w.data.short}](${u(`/work/${w.id}/`)}): ${w.data.line}.${isPlaceholder(w.data.overview) || similar(w.data.line, w.data.overview) ? '' : ` ${w.data.overview}`}${w.data.status === 'in-progress' ? ' (case study in progress)' : ''}`),
    '',
    '## Team',
    ...studio.team.map((t) => `- ${t.name}, ${t.role} (${t.location})${t.linkedin ? `: ${t.linkedin}` : ''}`),
    '',
    '## Contact',
    `- Email: ${site.email}`,
    `- Book a call: ${site.calUrl}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
