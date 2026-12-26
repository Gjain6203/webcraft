# Netlify Deployment Guide — Webcraft.in

This project is configured for production deployment on **Netlify** using the **Next.js App Router** and `@netlify/plugin-nextjs`.

## 1. Repository & Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `.next`
- **Node.js version:** `20` (configured in `netlify.toml`)
- **Runtime integration:** `@netlify/plugin-nextjs` (configured in `netlify.toml`)

## 2. Environment Variables

Configure these in **Netlify Dashboard → Site configuration → Environment variables**:

| Variable | Value (Production) | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://webcraft.in` | Canonical URL for metadata, Open Graph, and `sitemap.xml` |
| `NEXT_PUBLIC_ENABLE_REMOTE_API` | `false` | Keep `false` in Phase 1 (uses centralized TypeScript data) |
| `NEXT_PUBLIC_API_BASE_URL` | `https://api.webcraft.in/v1` | Phase 2 REST API endpoint (Hostinger VPS / Express.js) |

## 3. Custom Domain & HTTPS

1. In Netlify Dashboard, go to **Domain management → Add a domain**.
2. Add `webcraft.in` and `www.webcraft.in`.
3. Point your DNS records (`A` / `ALIAS` / `CNAME`) to Netlify's load balancer as instructed in the dashboard.
4. Enable **HTTPS (Let's Encrypt SSL)** and **Force HTTPS**.

## 4. Netlify Forms & Email Notifications

Static form definitions are located in `public/__forms.html` so Netlify's build-time form detector registers all 4 forms:
- `contact-enquiry`
- `project-enquiry`
- `quote-request`
- `consultation-request`

To enable email notifications:
1. Go to **Netlify Dashboard → Forms → Form notifications**.
2. Add **Email notification** for each form to your team inbox (`jaingau6203@gmail.com`).

## 5. Deploy Previews & SEO Protection

- `netlify.toml` automatically sets `X-Robots-Tag: noindex, nofollow` on `deploy-preview` and `branch-deploy` contexts.
- `src/app/robots.ts` also disallows indexing when `CONTEXT !== "production"`.
- Production builds serve `https://webcraft.in/sitemap.xml` and `https://webcraft.in/robots.txt`.

