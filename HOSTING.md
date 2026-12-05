# HOSTING — production and staging

| Environment | Branch | Address | Who can see it |
|---|---|---|---|
| **Production** | `main` | https://www.basicshapes.co | Everyone |
| **Staging** | `staging` | https://staging.basicshapes.co | Team only (Cloudflare Access) |
| **PR previews** | any other branch | `<branch>.<project>.pages.dev` | Anyone with the link (noindex) |

**Flow:** feature branch → PR into `staging` → check staging.basicshapes.co → PR `staging` → `main` → live.

Hosting: Cloudflare Pages (free). Domain: registered at GoDaddy, DNS on Cloudflare.

---

## A. Production (one-time)

1. **Pages project** — Cloudflare → Workers & Pages → Create → Pages → Connect to Git → `heyzango/basic`.
   Preset **Astro** (build `npm run build`, output `dist`), env var `NODE_VERSION = 22`, production branch **`main`** → Save and Deploy. Check the `*.pages.dev` link.
2. **Add the domain** — Cloudflare home → Onboard a domain → `basicshapes.co` → Free. Make sure every **MX** and **TXT** record from GoDaddy is listed (email).
3. **GoDaddy** — Domain Portfolio → basicshapes.co → DNS → **DNSSEC** off (if on) → **Nameservers** → Change → "I'll use my own nameservers" → paste Cloudflare's two → Save. Wait for "basicshapes.co is active".
4. **Connect** — Pages project → Custom domains → add `www.basicshapes.co`, then `basicshapes.co`.
   Redirect rule (basicshapes.co zone → Rules → Redirect Rules): hostname equals `basicshapes.co` → dynamic `concat("https://www.basicshapes.co", http.request.uri.path)`, 301, keep query string.
5. **Switch off Readymag** — test `/aes/ /iforest/ /fragmatic/ /progress/ /about/` redirect, remove the domain in Readymag, delete leftover Readymag DNS records (never MX/TXT), cancel the plan.
6. **Finish** — Cloudflare DNS → Settings → Enable DNSSEC, add the DS record in GoDaddy · Pages → Settings → Variables: `CONTACT_WEBHOOK_URL` (Production) · Pages → Metrics → Web Analytics on.

## B. Staging (one-time, after A)

1. **Deploy the branch** — the `staging` branch already exists in GitHub. Pages builds it automatically; check Pages project → Deployments shows a successful **staging** build (alias `staging.<project>.pages.dev`).
2. **Custom domain** — Pages project → Custom domains → Set up a custom domain → `staging.basicshapes.co` → Activate.
3. **Point it at the branch** — Cloudflare → basicshapes.co → DNS → edit the `CNAME` named `staging`: change the target from `<project>.pages.dev` to **`staging.<project>.pages.dev`**. Keep it **Proxied (orange cloud)** — unproxied, it serves production instead.
4. **Make it private** — Cloudflare → Zero Trust → Access → Applications → Add → Self-hosted:
   domain `staging.basicshapes.co`, policy **Allow** → Emails ending in your studio domain (or list each teammate). Visitors now sign in with a one-time email code.
   Also: Pages project → Settings → General → enable the access policy for preview deployments.
5. **Separate settings** — Pages → Settings → Variables: give **Preview** its own `CONTACT_WEBHOOK_URL` (a test inbox), so staging form tests never reach real leads.
6. **Search engines** — `public/_headers` sends `X-Robots-Tag: noindex` on staging.basicshapes.co; `*.pages.dev` previews get it automatically.

## Day to day

```bash
git checkout staging && git pull
git checkout -b feature/new-case-study
# …edit, then:
npm run build            # must pass
git push -u origin feature/new-case-study
# PR → staging, review at staging.basicshapes.co, then PR staging → main
```

## If something goes wrong
- **Email stopped** — an MX record is missing in Cloudflare DNS; copy it from GoDaddy's old records.
- **Domain not loading** — nameservers not active yet, or a typo in them.
- **Staging shows the live site** — the `staging` CNAME still points at `<project>.pages.dev`, or it isn't proxied.
- **"Not secure"** — certificates take ~15 minutes after a domain turns Active.
