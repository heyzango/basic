/**
 * Cloudflare Worker for basicshapes.co.
 * Static pages come straight from `dist/` (see wrangler.jsonc → assets).
 * Only `/api/*` reaches this code (assets.run_worker_first).
 *
 * POST /api/contact: the contact form.
 * Set CONTACT_WEBHOOK_URL as a Secret on each Worker (Settings → Variables and Secrets):
 * the live Worker posts to the real inbox, basicshapes-staging to a test one.
 * TODO before launch: add Cloudflare Turnstile to the form and verify its token here.
 */
interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CONTACT_WEBHOOK_URL?: string;
}

const thanks = (request: Request) => Response.redirect(new URL('/contact/thanks/', request.url).toString(), 303);

async function contact(request: Request, env: Env): Promise<Response> {
  const form = await request.formData();
  if (form.get('website')) return thanks(request); // spam trap

  const brief = {
    name: String(form.get('name') ?? ''),
    email: String(form.get('email') ?? ''),
    company: String(form.get('company') ?? ''),
    launch: String(form.get('launch') ?? ''),
    needs: form.getAll('needs').map(String),
    timeline: String(form.get('timeline') ?? ''),
    message: String(form.get('message') ?? ''),
  };
  if (!brief.name || !brief.email.includes('@')) {
    return new Response('Name and a valid email are required.', { status: 400 });
  }
  if (env.CONTACT_WEBHOOK_URL) {
    await fetch(env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(brief),
    });
  }
  return thanks(request);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contact' || pathname === '/api/contact/') {
      if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });
      return contact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
