/**
 * Cloudflare Pages Function — handles the contact form (POST /api/contact).
 * TODO before launch:
 *  1. Choose how briefs reach you (e.g. an email API such as Resend or MailChannels, or a Slack webhook).
 *  2. Store its key as an environment variable in Cloudflare Pages (Settings → Variables), never in code.
 *  3. Add Cloudflare Turnstile to the form and verify its token here.
 */
interface Env { CONTACT_WEBHOOK_URL?: string }

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const form = await request.formData();
  if (form.get('website')) return Response.redirect(new URL('/contact/thanks/', request.url), 303); // spam trap

  const brief = {
    name: String(form.get('name') ?? ''),
    email: String(form.get('email') ?? ''),
    company: String(form.get('company') ?? ''),
    launch: String(form.get('launch') ?? ''),
    needs: form.getAll('needs').map(String),
    timeline: String(form.get('timeline') ?? ''),
    message: String(form.get('message') ?? ''),
  };
  if (!brief.name || !brief.email.includes('@')) return new Response('Name and a valid email are required.', { status: 400 });

  if (env.CONTACT_WEBHOOK_URL) {
    await fetch(env.CONTACT_WEBHOOK_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(brief) });
  }
  return Response.redirect(new URL('/contact/thanks/', request.url), 303);
};

// Minimal type so this file compiles without extra packages.
type PagesFunction<E> = (ctx: { request: Request; env: E }) => Promise<Response>;
