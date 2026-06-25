# Premium Portfolio

A production-ready full-stack portfolio site with an admin CMS, built on Next.js 15 App Router, TypeScript, Tailwind CSS v4, and PostgreSQL.

## Run & Operate

- `pnpm --filter @workspace/portfolio run dev` — run the portfolio (port 5000, served at `/`)
- `pnpm --filter @workspace/api-server run dev` — run the legacy API server (port 8080, served at `/express-api`)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/scripts run seed-portfolio` — seed the DB with demo data
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — JWT signing secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- **Frontend/Backend**: Next.js 15.5 (App Router, Server Components, API Routes)
- **DB**: PostgreSQL + Drizzle ORM (`@workspace/db`)
- **Styling**: Tailwind CSS v4 (CSS-variable based), dark purple theme
- **Animation**: Framer Motion, GSAP, Lenis smooth scroll
- **3D**: React Three Fiber + `@react-three/drei` (SSR-disabled, WebGL hero)
- **Auth**: JWT in httpOnly cookie `portfolio_auth`, verified via middleware + server components
- **Validation**: Zod, react-hook-form

## Where things live

- `artifacts/portfolio/` — Next.js 15 app (the portfolio)
- `artifacts/portfolio/src/app/` — App Router pages
- `artifacts/portfolio/src/components/` — React components (admin/, home/, work/, services/, blog/, layout/, three/)
- `artifacts/portfolio/src/lib/auth.ts` — JWT auth helpers
- `artifacts/portfolio/src/middleware.ts` — Next.js edge middleware (protects /admin/*)
- `artifacts/portfolio/src/app/api/` — API routes (auth, projects, blog, services, contact, testimonials, settings, seed)
- `lib/db/src/schema/` — Drizzle ORM schema (users, projects, blog, services, contact, testimonials, settings)
- `scripts/src/seed-portfolio.ts` — DB seed script

## Architecture decisions

- **Next.js App Router** over React+Vite+Express: server components fetch from DB directly, no round-trip API needed for public pages.
- **Auth via middleware**: `src/middleware.ts` guards `/admin/*` at the edge (excludes `/admin/login`). Admin layout renders sidebar when authenticated, otherwise just renders children — avoids redirect loops.
- **api-server artifact path changed to `/express-api`**: original `/api` path conflicted with Next.js API routes. Portfolio's Next.js handles all `/api/*` traffic.
- **3D hero is SSR-disabled**: `dynamic(() => import('./HeroScene'), { ssr: false })` avoids Node.js WebGL errors.
- **Seed script in `@workspace/scripts`**: HTTP seed endpoint conflicts with proxy routing, so seeding is done via `pnpm --filter @workspace/scripts run seed-portfolio`.

## Product

- **Homepage**: Animated hero with 3D WebGL scene, featured work, services preview, testimonials, blog preview, contact CTA.
- **Work**: Filterable project grid with category tabs, animated cards, individual project detail pages.
- **Services**: Service cards with pricing, features list, "Most Popular" badge.
- **Blog**: Post listing with read time, category, individual post pages.
- **Contact**: Contact form with validation, DB-persisted messages.
- **Admin CMS**: Dashboard overview, project manager, blog manager, services manager, messages inbox, site settings — all behind JWT auth.

## Admin Access

- URL: `/admin/login`
- Credentials (after seeding): `admin@portfolio.com` / `admin123`
- Seed command: `pnpm --filter @workspace/scripts run seed-portfolio`

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Next.js 15.1.0 is blocked by Replit's package firewall (deprecated). Use `^15.3.0`.
- The dev script must use `${PORT:-5000}` syntax (not `$PORT`) — pnpm doesn't inject the artifact env var when the var is unset.
- **Workflow revert fix (permanent)**: After every checkpoint, Replit re-applies the `react-vite` integrated skill template which resets the package.json `dev` script back to Vite. The permanent fix is `artifact.toml` `[services.development] run` using `pnpm --filter @workspace/portfolio exec next dev -p 5000 -H 0.0.0.0` — this calls `next` directly via `exec`, bypassing `pnpm run dev` and the package.json script entirely.
- 3D scenes fail silently in screenshot/test environments (no WebGL GPU). They work correctly in real browsers.
- Framer Motion card animations start at `opacity: 0` — screenshot tools capture the initial frame, making cards look invisible. This is expected.
- Admin layout applies to ALL `/admin/*` routes including login — auth guard must live in middleware, not the layout.
- `@workspace/scripts` must have `@workspace/db` and `bcryptjs` as dependencies to run the seed script.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
