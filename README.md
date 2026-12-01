# Thea Events

Marketing website and quote-request system for Thea Events — event planning for
weddings, birthday celebrations and tombstone unveilings across South Africa.

Live pages:

| Route            | Purpose                                              |
| ---------------- | ---------------------------------------------------- |
| `/`              | Public site: services, gallery, quote request form   |
| `/admin`         | Private dashboard for managing incoming quote leads  |
| `/auth/callback` | Sign-in redirect for the admin dashboard             |

## Stack

- **Frontend:** React 19 + TypeScript, built with Vite 7, styled with Tailwind CSS 4 and shadcn/ui components
- **Backend:** [Convex](https://convex.dev) (hosted database + functions — stores quote requests and admin users)
- **Auth:** OIDC sign-in protecting the admin dashboard
- **Package manager:** pnpm (lockfile included — please use pnpm, not npm/yarn, so versions match)

## Local development

Requirements: Node 20+ and pnpm (`npm i -g pnpm`).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                     # http://localhost:5173
```

The quote form and admin dashboard talk to the Convex backend, so you'll need a
Convex deployment even for local work:

```bash
npx convex dev               # creates/links a dev deployment and pushes convex/ functions
```

## Deploying to Afrihost

The site works with **no backend at all**: quote requests open WhatsApp with the
details pre-filled. The Convex database and `/admin` dashboard are optional and
switch on automatically when their `VITE_*` values are supplied at build time.
Until then, `/admin` simply shows the 404 page.

### Option A: manual upload (no tools needed)

1. In Afrihost ClientZone, open the hosting product and launch **cPanel → File Manager**.
2. Open `public_html/`. Turn on *Settings → Show Hidden Files*. Delete any old site files.
3. Upload `thea-events-afrihost-upload.zip`, right-click it → **Extract**, then delete the zip.
   `index.html`, `.htaccess`, `assets/` and `images/` must sit directly inside `public_html/`,
   not in a sub-folder.
4. Upload the three photos into `public_html/images/` (see *Images* below).
5. cPanel → **SSL/TLS Status** → run AutoSSL.

### Option B: auto-deploy from GitHub

1. Push this folder to a GitHub repository (branch `main`).
2. In the repo: **Settings → Secrets and variables → Actions**, add `FTP_SERVER`,
   `FTP_USERNAME` and `FTP_PASSWORD` (from cPanel → *FTP Accounts*).
3. Every push to `main` now builds the site and uploads it to `public_html/`.
   It can also be run by hand from the **Actions** tab ("Deploy to Afrihost" → *Run workflow*).
   If Afrihost refuses FTPS, change `protocol: ftps` to `protocol: ftp` in
   `.github/workflows/deploy-afrihost.yml`.
4. Commit the photos into `public/images/` so they deploy with the site.

### Turning on the database + /admin (optional)

```bash
npx convex deploy
```

In the Convex dashboard (**Settings → Environment Variables**), set `OIDC_AUTHORITY` and
`OIDC_CLIENT_ID`. Then supply `VITE_CONVEX_URL`, `VITE_OIDC_AUTHORITY`,
`VITE_OIDC_CLIENT_ID` and `VITE_OIDC_REDIRECT_URI`, either in `.env.local` for a local
`pnpm build`, or as GitHub secrets for Option B. After that, rebuild and redeploy.

### 3. After go-live checklist

- [ ] Submit a test quote from the live site and confirm it appears in `/admin`
- [ ] Sign in to `/admin` on the production domain (redirect URI must match `VITE_OIDC_REDIRECT_URI`)
- [ ] Point the domain's DNS at the host and confirm HTTPS is active
- [ ] Update `VITE_OIDC_REDIRECT_URI` and the OIDC app's allowed redirect URLs to the final domain

## Images

Three images are referenced from `public/images/` and must be present before go-live:

| File | Used for |
| --- | --- |
| `images/thea-portrait.jpg` | Portrait photo in the About section |
| `images/traditional-attire.jpg` | Traditional attire photo in the gallery section |
| `images/og-image.jpg` | Social share preview (1200x630 recommended) |

Drop the photos into `public/images/` with those exact names. After launch, change the
`og:image` / `twitter:image` URLs in `index.html` to the full live address
(e.g. `https://www.yourdomain.co.za/images/og-image.jpg`) so social platforms can fetch it.

## Project structure

```
convex/            Backend schema and functions (quotes.ts, users.ts, schema.ts)
src/
  pages/           Index (public site), admin dashboard, auth callback, 404
  pages/_components/   Quote dialog and gallery lightbox
  components/ui/   Reusable UI primitives (buttons, dialogs, forms, etc.)
  components/providers/  App-wide providers (theme, auth, data)
  hooks/           Shared React hooks
index.html         Entry document, SEO/meta tags and fonts
```

## Handy scripts

```bash
pnpm dev              # local dev server with hot reload
pnpm build            # type-check + production build to dist/
pnpm preview          # serve the production build locally
pnpm lint             # eslint
pnpm prettier-fix     # format the codebase
```
