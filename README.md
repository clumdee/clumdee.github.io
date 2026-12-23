# Tua's Random Walk

Personal blog and portfolio by **Chatdanai (Tua) Lumdee**, built with **Astro v5 + Tailwind CSS v4** and hosted on **Cloudflare Workers Static Assets**.

## Setup

1. **Node.js (v22 LTS)** and dependencies:
   ```bash
   npm install
   ```
2. **Cloudflare authentication (for `preview` / `deploy`):**
   ```bash
   cp .env.example .env
   chmod 600 .env
   ```
   Set `CLOUDFLARE_API_TOKEN` in `.env` (Cloudflare Dashboard → My Profile → API Tokens → *Edit Cloudflare Workers*).

## Commands

| Command | Purpose | Target |
| --- | --- | --- |
| `npm run dev` | Local Astro dev server (hot reload) | `http://localhost:4321` |
| `npm run build` | Build static site + Pagefind search index | `./dist` |
| `npm run dev:cf` | Local Cloudflare Workers preview (tests `_redirects` & `_headers`) | `http://127.0.0.1:8787` |
| `npm run check` | TypeScript & Astro typecheck | — |
| `npm run check:ui` | Playwright desktop/mobile + dark mode QA | `/tmp/tua-website-qa` |
| `npm run check:ui:clean` | Remove temporary QA screenshots | `/tmp/tua-website-qa` |
| `npm run preview` | Upload preview version (does not affect prod) | `https://dev-tua-website.chatdanai-l.workers.dev` |
| `npm run deploy` | Production build + CLI deploy fallback | Production Worker |

## Branching Model

- **`gh-pages`** — GitHub Pages branch keeping `clumdee.github.io` live (switches to redirect stubs after custom domain launch).
- **`main`** — staging/working branch (`npm run preview` → `dev-tua-website.chatdanai-l.workers.dev`).
- **`prod`** — production branch connected to Cloudflare Workers Git Integration.

Standard cycle:
1. Open a GitHub Issue (`improvement` or `bug`, sized `S`, `M`, or `L`).
2. Create a branch off `main` (`feat/...`, `fix/...`, `content/...`, `chore/...`).
3. Implement and test locally (`npm run check`, `npm run build`, `npm run check:ui`).
4. Open a PR into `main`, review, and merge.
5. Run `npm run preview` (after approval) and verify on `dev-tua-website.chatdanai-l.workers.dev`.
6. When approved for production, open/merge a release PR `main` → `prod`.
