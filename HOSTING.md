# HOSTING — production and staging

| Environment | Branch | Worker | Address | Who can see it |
|---|---|---|---|---|
| **Production** | `main` | `basicshapes` | https://www.basicshapes.co (basicshapes.co redirects) | Everyone |
| **Staging** | `staging` | `basicshapes-staging` | https://staging.basicshapes.co | Team only (Cloudflare Access) |
| **Branch previews** | any other branch | `basicshapes` (Preview) | `<branch>-basicshapes.<account>.workers.dev` | Anyone with the link (noindex) |

**Flow:** feature branch → PR into `staging` → check staging.basicshapes.co → PR `staging` → `main` → live.

Hosting: Cloudflare **Workers** with static assets (free). Domain: registered at GoDaddy, DNS on Cloudflare.
Config: `wrangler.jsonc` · Worker code (contact form only): `worker/index.ts` · pages are served from `dist/`.

---

## A. Production — done ✅ (for reference)

1. Workers & Pages → Create → Import a repository → `heyzango/basic` → Worker name **`basicshapes`**, production branch **`main`**.
   Build command `npm run build` · Deploy command `npx wrangler deploy`.
2. Domain added to Cloudflare; GoDaddy → Nameservers → Cloudflare's two (`isaac` / `rose`.ns.cloudflare.com).
3. Old GoDaddy A / CNAME / CAA records deleted in **Cloudflare** DNS (MX and TXT kept — that's Google email).
4. Worker `basicshapes` → Domains → Add `basicshapes.co` and `www` (Production).
   Rules → Redirect Rules → template "Redirect from root to WWW".
5. Still to do: Worker `basicshapes` → Settings → Variables and Secrets → add **Secret** `CONTACT_WEBHOOK_URL` (where briefs go) ·
   DNS → Settings → enable DNSSEC and add the DS record in GoDaddy · turn on Web Analytics.

## B. Staging (one-time)

1. **Clean up** — Worker `basicshapes` → **Domains** → remove the `staging.basicshapes.co` / `*.staging.basicshapes.co` entry (it was added as a Preview domain, which would put staging at `staging.staging.basicshapes.co`).
2. **Create the staging Worker** — Workers & Pages → Create → Import a repository → `heyzango/basic` again:
   - Worker name: **`basicshapes-staging`** (exactly — it must match `wrangler.jsonc`)
   - Production branch: **`staging`**
   - Build command: `npm run build`
   - Deploy command: **`npx wrangler deploy --env staging`**
   → Deploy. Open its `basicshapes-staging.<account>.workers.dev` link to check.
3. **Address** — Worker `basicshapes-staging` → Domains → Add domain → subdomain `staging` → Enable for **Production** → Add domain.
   (If it errors with "externally managed DNS records", delete the old `staging` row in DNS → Records first.)
4. **Make it private** — Zero Trust → Access → Applications → Add → Self-hosted:
   domain `staging.basicshapes.co`, policy **Allow** → the team's emails. Visitors sign in with a one-time email code.
5. **Test inbox** — Worker `basicshapes-staging` → Settings → Variables and Secrets → Secret `CONTACT_WEBHOOK_URL` = a test inbox, so form tests never reach real leads.
6. **Search engines** — `public/_headers` sends `X-Robots-Tag: noindex` on staging.basicshapes.co; workers.dev previews get it automatically.

Each push to `staging` now rebuilds staging.basicshapes.co; each push to `main` rebuilds the live site.

## Day to day

```bash
git checkout staging && git pull
git checkout -b feature/new-case-study
# …edit, then:
npm run build            # must pass
git push -u origin feature/new-case-study
# PR → staging, review at staging.basicshapes.co, then PR staging → main
```

Test the Worker locally (form included): `npm run build && npx wrangler dev --env ""`.

## If something goes wrong
- **Build fails with "directory ./dist does not exist"** — the Worker's Build command is empty; set it to `npm run build`.
- **Staging shows the live site** — the `staging` domain is attached to `basicshapes`, not `basicshapes-staging`, or its deploy command is missing `--env staging`.
- **"Hostname already has externally managed DNS records"** — delete that hostname's A / AAAA / CNAME rows in **Cloudflare** DNS (not GoDaddy), then add the domain again.
- **Email stopped** — an MX record is missing in Cloudflare DNS.
- **"Not secure"** — certificates take ~15 minutes after a domain is added. CAA records limiting issuers can block them.
- **Contact form returns 405** — the request wasn't a POST, or `/api/*` was removed from `run_worker_first` in `wrangler.jsonc`.
