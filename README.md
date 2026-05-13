# Skolaris AI

**Skolaris AI** is a web front-end for an AI-assisted Indian scholarship journey: help students discover schemes, check eligibility with a guided flow, and browse a curated library with smart filtering.

This repository implements the **Skolaris AI** experience—marketing site, eligibility dashboard, scholarship library, and a lightweight admin shell—using static mock data and client-side rules (no backend required to run the UI).

## What you get

- **Landing (`/`)** — Hero, trust stats, five-step story, feature grid, impact section, and calls to action aligned with Skolaris AI positioning.
- **Eligibility (`/dashboard`)** — Five-step wizard (name, education, category, income, state), animated analysis step, and an **eligibility score** derived from profile fit and how many library entries match your answers.
- **Scholarship library (`/scholarships`)** — Search, category and level filters, verified-style listings, and optional filtering using the **last completed eligibility profile** (stored in the browser).
- **Admin (`/admin`)** — Placeholder area for future college-admin tools.

Apply actions on listings link to the official **National Scholarships Portal** (`https://scholarships.gov.in/`).

## Tech stack

| Layer    | Choice |
| -------- | ------ |
| Build    | Vite 5 |
| UI       | React 18, TypeScript |
| Styling  | Tailwind CSS 3 |
| Routing  | React Router 6 |

## Getting started

Requires **Node.js 18+** and npm.

```bash
npm install
npm run dev
```

Open the URL Vite prints (typically `http://localhost:5173`).

| Script | Purpose |
| ------ | ------- |
| `npm run dev` | Development server with HMR |
| `npm run build` | Typecheck + production build to `dist/` |
| `npm run preview` | Preview the production build locally |

## How eligibility ties to the library

Business logic for **matching** and **scoring** lives in `src/lib/eligibility.ts`:

- Schemes are matched using **education level**, **category** (against reservation tags on mock data), **income band** vs parsed income caps on each listing, and **state** when `applicableStates` is set on a record.
- The **score** (0–100) reflects coverage (share of matching listings) plus weighted signals from the form.
- After a successful run, results are saved under **`skolaris_eligibility_v1`** in `sessionStorage`. The scholarships page reads this to offer **“Filtered by your eligibility”** until the user clears it.

Mock scholarships are defined in `src/data/scholarships.ts`.

## Branding

- **`public/skolaris-logo.png`** — Used beside **Skolaris AI** in the header and app shell, and as the site favicon / Apple touch icon (`index.html`).

## Source layout

```
src/
  App.tsx
  components/     # AppShell, BrandLogo, SiteHeader, SiteFooter
  data/           # scholarships.ts — mock schemes
  lib/            # eligibility.ts — rules, score, persistence
  pages/          # HomePage, DashboardPage, ScholarshipsPage, AdminPage
```

## Product name

Use **Skolaris AI** in user-facing copy and documentation. The npm package name in `package.json` may differ; treat **Skolaris AI** as the customer-facing product name.

## License

The project is marked **private** in `package.json`. Add a `LICENSE` file if you plan to open-source or redistribute the code.
