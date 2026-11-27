# Keeplo Website

Frontend for Keeplo, built with Next.js (App Router), TypeScript, Tailwind CSS v4 and ESLint.

## Scripts

```bash
npm run dev     # start the dev server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

## Structure

```
src/
  app/            # App Router routes, root layout and global styles
  lib/fonts.ts    # all typefaces (next/font)
  styles/
    tokens/       # design tokens generated from Figma variables (don't hand-edit values)
    fonts.css     # font stacks -> font-display / font-body / font-english
    layout.css    # layout-container and layout-grid utilities
public/           # static assets served from /
```

## Design tokens

Tokens mirror the Figma file's variables, using Figma's own CSS names and aliases.

| Figma | CSS variables | Tailwind |
| --- | --- | --- |
| Primitives | `--navy-800`, `--coral-500`, ... | `bg-navy-800` |
| semantic | `--brand-primary`, `--text-secondary`, `--surface-subtle`, ... | `bg-brand-primary`, `text-text-secondary` |
| Keeplo Ring | `--ring-surface-card`, ... | `bg-ring-surface-card` |
| Spacing | `--spacing-md` (16px), ... | `p-md`, `gap-xl`, `m-2xs` |
| Radius | `--radius-md` (8px), ... | `rounded-md`, `rounded-full` |
| Typography | `--font-size-*`, `--line-height-*`, `--font-weight-*` | `text-display-2xl`, `text-body-md` |
| Text styles | — | `type-display-2xl-bold`, `type-body-md-regular`, `type-button-lg`, ... |

- Tailwind's default colors, font sizes and radius scale are removed, so only Figma values are available.
- Spacing names also drive sizing utilities: `w-md` / `max-w-md` = 16px, not Tailwind's container widths. The numeric scale (`p-4`) still works.
- Typography uses the Figma **Mobile** values by default and switches to **Desktop** values at `lg` (1024px).
- Layout: `layout-container` (max 1440px, side margins 16px mobile, 32px tablet, growing to 96px at 1440px) and `layout-grid` (4, 8 or 12 columns).

Path alias: `@/*` maps to `src/*`.

## SEO

- **Site settings:** `src/config/site.ts` holds the name, description, locale and X handle. Fill in the TODOs with approved content only.
- **Environment:** copy `.env.example` to `.env.local`.
  - `SITE_URL` is the final domain.
  - `SITE_INDEXABLE=true` belongs only on production. Without both, every page is `noindex` and `robots.txt` blocks crawlers.
- **Page metadata:** each page exports `createPageMetadata({ path, title, description })` from `src/lib/metadata.ts`. That sets the title (`<title> | Keeplo`), the description, the canonical URL, Open Graph and the X card.
- **Sitemap:** `sitemap.xml` is generated from `src/config/routes.ts`. Add every public page there.

## Brand assets (favicon and share images)

All icons and the share image are generated from the official stacked logo,
`src/assets/brand/keeplo-stacked-primary.svg` (supplied by the client). The
logo geometry is unchanged; colors follow the client's navy reference. To
rebuild them after a logo change, run:

```bash
node scripts/generate-brand-assets.mjs .
```

Next.js picks these up automatically by file name:

| File | Purpose | Spec |
| --- | --- | --- |
| `src/app/favicon.ico` | Browser tab icon | K mark on navy, 16, 32 and 48px |
| `src/app/icon.svg` | Modern browsers | K mark on a rounded navy tile, vector |
| `src/app/apple-icon.png` | iOS home screen | 180×180, full-bleed navy |
| `src/app/opengraph-image.png` | Link previews (WhatsApp, X, LinkedIn, …) | 1200×630, full logo on navy |
| `src/app/opengraph-image.alt.txt` | Alt text for the share image | Arabic |
| `public/brand/keeplo-logo-512.png` | Logo in the Organization structured data | 512×512 |

X uses the Open Graph image (no separate `twitter-image` is needed).

Files in `src/app/` apply site-wide. To give a page its own share image, put an `opengraph-image.png` in that page's route folder.

## Arabic / RTL

- The root layout sets `<html lang="ar" dir="rtl">`, so the whole site is right-to-left by default.
- Fonts are configured in `src/lib/fonts.ts`: IBM Plex Sans Arabic (body, the default), IBM Plex Sans (English) and Thmanyah Serif Display (display, loaded from local files). Each sets a Figma-named variable (`--font-family-body`, etc.). To change fonts, edit `src/lib/fonts.ts` only.
- Use Tailwind's logical utilities so layouts mirror correctly: `ms-*` / `me-*`, `ps-*` / `pe-*`, `start-*` / `end-*`, `text-start` / `text-end`, `border-s` / `border-e`, `rounded-s-*` / `rounded-e-*`. Avoid `ml-*`, `mr-*`, `left-*`, `right-*`, `text-left` and `text-right` unless something must stay physical.
- For direction-specific tweaks, use the `rtl:` and `ltr:` variants, e.g. `rtl:rotate-180` on an arrow icon.
- For embedded LTR content (code, emails, phone numbers, Latin brand names), wrap it in an element with `dir="ltr"`, or use `<bdi>` for user-generated text.

## Deployment

- **Repository:** https://github.com/HUSSAM205/keeplo (branch `main`)
- **Production URL:** https://keeplosa.com (`www.keeplosa.com` redirects to it; also served at https://keeplo.vercel.app)
- **DNS (GoDaddy):** `A @ 216.198.79.1`, `A @ 64.29.17.1`, `CNAME www keeplosa.com`
- **Hosting:** Vercel project `keeplo`, framework preset Next.js, root directory `./`,
  default build (`next build`), install (`npm install`, which uses `package-lock.json`) and output settings.
- **Workflow:** every push to `main` triggers a production deployment on Vercel.
  Pushes to other branches and pull requests get preview deployments.
- **Requirements:** Node.js 20.9 or later and npm. Locally: `npm ci`, then `npm run dev` or `npm run build`.
- **Type checks:** `next build` type-checks the project. To run `npx tsc --noEmit` on its own,
  run `npx next typegen` first, which generates the route types (`PageProps`, `LayoutProps`).

### Environment variables

Both are optional. Set them in Vercel → Project → Settings → Environment Variables, Production only.

| Variable | Purpose | When to set |
| --- | --- | --- |
| `SITE_URL` | Canonical, Open Graph and sitemap origin. Production: `https://keeplosa.com` | Set in Vercel (Production) |
| `SITE_INDEXABLE` | `true` lets search engines index the site. Production: `true` | Set in Vercel (Production) only |

Without them the site still works, but every page is `noindex` and `robots.txt` blocks crawlers.

### Backend

The site is frontend-only. Forms (login, signup, contact, book a meeting, portal) run on
sample data and dev previews. The backend contracts are described in `docs/`.
