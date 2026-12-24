# AGENTS.md — Tua's Random Walk (`tua-website`)

## Project Overview
- **Site:** Tua's Random Walk (`https://chatdanailumdee.com`) — personal technical blog & portfolio by Chatdanai (Tua) Lumdee.
- **Stack:** Astro v5 (static output to `./dist`), Tailwind CSS v4 (`@tailwindcss/typography`), build-time KaTeX (`remark-math` + `rehype-katex`), Shiki dual-theme highlighting, and Pagefind static search.
- **Hosting:** Cloudflare Workers Static Assets (`wrangler.jsonc` → `./dist`), mirroring `ss-website`.
- **URLs:**
  - **Production:** `https://chatdanailumdee.com` (and `https://tua-website.chatdanai-l.workers.dev`, gated by Access)
  - **Preview (`dev` alias):** `https://dev-tua-website.chatdanai-l.workers.dev` (gated by Access)
- **Legacy Site:** `gh-pages` branch serves static redirect stubs on `https://clumdee.github.io` pointing to `https://chatdanailumdee.com` to preserve search traffic and bookmarks.

## Repository Layout
- `src/config/site.ts` — site metadata, social links, centralized CV path (`SITE.social.cv`), analytics IDs
- `src/content.config.ts` — typed Content Collection schema for blog posts
- `src/content/posts/<category>/` — Markdown posts (`coding/`, `optics/`, `random/`)
- `src/data/quotes.ts` — local curated quote list for post headers
- `src/data/talks.ts` — structured talks & presentations metadata
- `src/layouts/BaseLayout.astro` — global HTML shell, SEO/OG/JSON-LD, theme toggle, production-only analytics
- `src/pages/` — Home, `/coding/`, `/optics/`, `/talks/`, `/random/`, `/[category]/[slug]`, `/optics/supp/...`, `/rss.xml`, `/404`
- `public/` — static assets preserving legacy paths (`/coding/img/`, `/optics/img/`, `/random/`, `/talks/talks-pdf/`, `/static/`), `ads.txt`, `robots.txt`, `_redirects`, `_headers`
- `scripts/wrangler.sh` — loads `.env` safely and invokes Wrangler
- `scripts/visual-check.py` — Playwright desktop/mobile visual & DOM QA checker (writes temp PNGs to `/tmp/tua-website-qa`)
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration

## Asset, URL & SEO Conventions
- **Always use root-relative paths** (`/coding/img/...`, `/static/etc/...`, `/talks/talks-pdf/...`) for local assets so local dev and preview URLs load the current branch's assets rather than production.
- **Preserve exact post slugs** via frontmatter `slug` so existing URLs (including `blockchain-DIY-with-python` and `what's-your-personality-type`) never break.
- **Analytics/Ads are production-only**: GA4 (`G-NG12M3TDGG`), Google Ads (`AW-16846140344`), and AdSense (`ca-pub-1469161366135496`) only load when `PUBLIC_SITE_ENV=production` on non-preview hosts. Preview builds automatically include `<meta name="robots" content="noindex, nofollow">`.
- **Keep `public/ads.txt` and `public/_redirects` intact.**

## Commands
- `npm run dev` — Astro dev server with hot reload (`http://localhost:4321`)
- `npm run build` — build `./dist` + generate Pagefind search index
- `npm run dev:cf` — build and serve via `wrangler dev` (`http://127.0.0.1:8787`) for full Cloudflare Workers `_redirects` / `_headers` parity
- `npm run check` — Astro + TypeScript strict typecheck
- `npm run check:ui` — run Playwright desktop (`1440×900`) & mobile (`390×844`) QA across key routes + dark mode
- `npm run check:ui:clean` — remove temporary `/tmp/tua-website-qa` screenshots
- `npm run preview` — upload preview build to `https://dev-tua-website.chatdanai-l.workers.dev` (`--preview-alias dev`)
- `npm run deploy` — production build & CLI deploy fallback
- `npm run versions` — list uploaded and live Cloudflare Worker versions

## Branching & Release Workflow
- **`gh-pages`:** Legacy GitHub Pages branch (`https://clumdee.github.io`) — do not touch until domain cutover.
- **`main`:** Working/staging branch; maps to `npm run preview` (`dev-tua-website.chatdanai-l.workers.dev`).
- **`prod`:** Production branch connected to **Cloudflare Workers Git Integration** (merging `main` → `prod` auto-deploys production; `npm run deploy` is CLI fallback).
- **Feature work:**
  1. Start from a GitHub Issue (sized `S`, `M`, or `L`).
  2. Create a branch off `main`: `feat/<slug>`, `fix/<slug>`, `content/<slug>`, or `chore/<slug>`.
  3. Implement and verify locally with `npm run check`, `npm run build`, and `npm run check:ui` (inspect desktop & mobile screenshots in `/tmp/tua-website-qa`, verify zero overflow/broken images/console errors; keep `/tmp/tua-website-qa` available during PR review/discussion).
  4. Open a PR targeting `main` referencing the issue (`Closes #<num>`).
  5. After review & merge to `main`, run `npm run check:ui:clean` to remove temporary QA screenshots, and wait for user approval before uploading preview (`npm run preview`).
  6. After user checks preview and approves release, open/merge release PR `main` → `prod` (Cloudflare auto-deploys `prod`).

### Tiered Role Pattern
- **Small (`S`)** (typo, copy fix, CV link update, small styling tweak): Single-agent fast lane.
- **Medium/Large (`M`/`L`)** (new post/series, new page/widget, layout redesign, SEO/performance overhaul):
  1. **PM / UX & Copy:** Clarify scope, reader experience, EN/TH copy, and acceptance criteria in the Issue.
  2. **Dev:** Implement cleanly on a feature branch and test locally (`npm run check`, `npm run build`, `npm run check:ui`).
  3. **Reviewer / QA:** Fresh review pass checking mobile/desktop layout, light & dark mode, broken links/images, math/code rendering, accessibility, SEO tags, and asset size before PR approval.

## Strict Guardrails
- **NEVER** run `npm run preview` or `npm run deploy` without explicit user approval.
- **NEVER** merge PRs, push to `prod` or `gh-pages`, or commit directly to `prod`/`gh-pages` without explicit user approval.
- **NEVER** read, echo, print, log, or commit `.env` or Cloudflare API tokens.
- **NEVER** commit temporary QA screenshots (`/tmp/tua-website-qa`) into the repo.
