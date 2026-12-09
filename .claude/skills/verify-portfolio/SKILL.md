---
name: verify-portfolio
description: Use to run, test, or prove a change works in the personal portfolio site (Next.js app in my-personal-website/).
---

# Verify: portfolio

All commands run from `my-personal-website/`. Deployed by Vercel on push to `main`.

## Run

- Install: `npm ci`
- Dev: `npm run dev` → http://localhost:3000
- Production check: `npm run build && npx next start -p 3917` (use a free port; another local app may hold 3000)
- Env vars (`.env.local`, names only): `GEMINI_API_KEY` (Ask AI chat), `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (visitor ticker). The build passes with none of them set.

## Checks (same as CI, `.github/workflows/ci.yml`)

1. `npm run lint`: includes a rule that bans the em-dash (—) in strings and JSX text. Comments and `className` values are exempt.
2. `npx tsc --noEmit`
3. `npm run build`

## Feature map

| Feature | Route | What proves it works |
|---|---|---|
| Home page | `/` | 200, the `<h1>` contains "Lee Chen Wei" |
| 3D world | `/3d` | 200, then in a browser: "Loading 3D world…" gives way to the scene. Needs a real browser (WebGL); curl proves only the shell |
| RAG case study | `/projects/agentic-rag` | 200 |
| Ask AI knowledge base | `GET /api/ask` | JSON with `files` (18 at last check) |
| Ask AI chat | `POST /api/ask` | With a key: an answer with [n] citations. Without a key: 503 "AI is offline right now…" |
| Share image | `/opengraph-image` | 200 `image/png`. Open it and look: no em-dash, claims match `src/data` |
| SEO | `/robots.txt`, `/sitemap.xml` | 200 |
| Unknown page | any other path | 404 |

Visual changes: take a screenshot at desktop and mobile widths and look at it. Project images load from `public/media/thumbs/` (480 px); the full-size files in `public/media/` open on click.

## Content rules (from the owner)

- Every number or claim in copy must trace to `src/data/*.ts` or a cited source. No invented metrics.
- No em-dashes in visible copy (lint enforces it).
- The site's facts are also the Ask AI knowledge base: editing `src/data` changes what the chatbot says.

## Traps

- Next warns about multiple lockfiles (a stray `~/package-lock.json` exists). It is only a warning.
- `/api/ask` rate limit is in memory per server instance (10 per minute per IP). It resets on each deploy and is not shared across instances.
- Do not push from the wrong GitHub account: the repo belongs to `leechenwei`. Check `gh auth status` first.

Last verified: 2026-12-09
