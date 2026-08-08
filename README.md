# GooDBy3 Garage — Next.js

A modern, responsive automotive website for **GooDBy3 Garage** — premium car
accessories and custom modification services. This is the original static
HTML/CSS/JS site converted to **Next.js (App Router) + TypeScript + CSS
Modules**.

## Getting started

```bash
npm install
npm run dev
# starts both the web app and API; open http://localhost:3000
```

To run the API separately:

```bash
npm run api
# API runs at http://localhost:3001
```

Open the website at `http://localhost:3000`. Port `3001` is only the backend API;
opening it directly shows an API status message.

The first API start creates a development admin account if no admin exists:

```text
Email: admin@goodby3.com
Password: Admin123!
```

Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_USERNAME`, and `JWT_SECRET` before
deployment. The frontend API URL is configured in `.env.local` with
`NEXT_PUBLIC_API_URL=http://localhost:3001`.

Submitted service requests are stored in `data/requests.json` and remain
available after the API restarts.
User accounts are stored in `data/users.json` with bcrypt password hashes. The
API uses an HttpOnly JWT cookie for sessions.

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint (next/core-web-vitals)
```

## Routes

| Page           | Route              | Notes                                                        |
| -------------- | ------------------ | ----------------------------------------------------------- |
| Home           | `/`                | Hero, featured products/services, why-us, gallery preview   |
| Products       | `/products`        | Category filter + live search (client component)            |
| Product Detail | `/product-detail?id=p01` | Reads `?id`, specs, compatible models, related products |
| Services       | `/services`        | Installation services + bundled packages                    |
| Gallery        | `/gallery`         | Filterable gallery with keyboard-navigable lightbox         |
| About          | `/about`           | Story, stats, mission/vision, timeline                      |
| Contact        | `/contact`         | Validated quotation form (prefills from `?product=`) + map  |
| Login          | `/login`           | Email/username and password login                          |
| Register       | `/register`        | New user registration                                       |
| Admin Dashboard| `/admin`           | Manage users, statuses, and replies                        |

## Project structure

```
src/
├── app/
│   ├── layout.tsx          → root layout: fonts, Navbar, Footer, BackToTop, ScrollReveal
│   ├── globals.css         → design tokens, reset, shared design-system utilities, keyframes
│   ├── page.tsx            → Home
│   ├── products/           → product listing (+ .module.css)
│   ├── product-detail/     → dynamic detail view (?id=)
│   ├── services/ gallery/ about/ contact/
├── components/             → reusable UI (each with its own *.module.css)
│   ├── Navbar / Footer / BackToTop / ScrollReveal
│   ├── Hero / HeroVisual / ServiceCard / Feature / ProductCard / Filters
│   ├── ProductsClient / GalleryClient / ProductDetailClient / ContactForm
│   ├── PageHeader / CtaBand
└── data/
    ├── products.ts         → product catalogue + helpers (typed)
    └── gallery.ts          → gallery + home-preview data (typed)
```

## Styling approach

The original design is a shared "design system" built on utility classes, so
styling is split two ways:

- **`app/globals.css`** holds the genuinely global layer that can't (or
  shouldn't) be scoped: `:root` design tokens, the CSS reset, cross-cutting
  utilities used as literal class strings everywhere (`.container`, `.btn*`,
  `.grid*`, `.section*`, `.eyebrow`, `.chamfer`, `.tone-*`, `.cta-band`,
  `.page-header`, `.tread`, `.hero-stripes`), the JS-toggled `.reveal`/`.in`
  classes, and `@keyframes`.
- **`*.module.css`** files scope every distinct component/page block
  (navbar, hero, cards, gallery, forms, product detail, about, …).

## Conversion notes

- Vanilla-JS behavior was ported to React:
  - `main.js` → `Navbar`, `BackToTop`, and `ScrollReveal` (IntersectionObserver
    + MutationObserver so dynamically-rendered `.reveal` nodes are picked up).
  - `filter.js` → `ProductsClient` (`useMemo` filtering + search).
  - `gallery.js` → `GalleryClient` (filter + keyboard-navigable lightbox).
  - `products.js` → typed data in `data/products.ts` + `ProductCard` /
    `ProductDetailClient`.
  - `contact.js` → `ContactForm` (controlled inputs, blur + submit validation,
    `?product=` prefill).
- Fonts are loaded via `next/font/google` (Poppins, Inter, JetBrains Mono),
  wired to the same `--font-*` tokens.
- Font Awesome 6 is loaded via CDN in the root layout.
- Internal links use `next/link`; `.html` links became clean routes.
- The contact form sends requests to the Express API, which stores them in
  `data/requests.json`.
- Authentication and role checks are enforced by the Express API. Normal users
  submit quotation forms from `/contact`; quotation details are visible only
  to admins, and admin routes require the `admin` role.
```
# Garage-Project-
