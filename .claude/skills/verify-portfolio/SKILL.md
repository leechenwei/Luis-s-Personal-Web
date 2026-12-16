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
| Notes list | `/notes` | 200, lists every note in `content/notes/` that is not `draft: true` (drafts show in `npm run dev` only) |
| Category filter | `/notes?kind=lesson` (or toolkit, story) | 200, only that kind is listed; chips show counts |
| Chinese version | `/notes/<file-name>/zh` | 200 when `<file-name>.zh.md` exists, else 404; the post shows an English / 中文 switch |
| One note | `/notes/<file-name>` | 200 for a published note; 404 for a draft in a production build. A note with an em-dash or bad front matter fails the build on purpose |
| Ask AI knowledge base | `GET /api/ask` | JSON with `files` (57 on 2026-12-10: site data plus one per note section, e.g. `notes/<slug>.md#<heading>`). Every `source` must be unique, else a citation opens several entries |
| Ask AI chat | `POST /api/ask`, body `{"messages":[{"role":"user","text":"What was his CGPA?"}]}` (field is `text`, not `content`) | With a key: 200, "3.80 / 4.00" with [n] citing `education.md`. Gemini busy or timed out: tries `gemini-flash-lite-latest`, then 200 with a "model is busy" list of matching sources. No key: 503 "AI is offline right now…" |
| Ask AI panel | `/`, button "Ask AI about Luis" | Run `node .claude/skills/verify-portfolio/askai-screens.mjs` against a dev server (see the file header). 11 screens, 280px fold phone to 1920 desktop; every column must be `true` and `errors` 0. It checks: fits the screen (small and large), citation opens sources, "Back to chat" stays visible on scroll, chat kept after reload, "New chat" clears, close |
| Share image | `/opengraph-image` | 200 `image/png`. Open it and look: no em-dash, claims match `src/data` |
| SEO | `/robots.txt`, `/sitemap.xml` | 200 |
| Unknown page | any other path | 404 |

Visual changes: screenshot with `impeccable shot <url> --viewport 1280x800` and `--viewport 390x844`, then look at both. Project images load from `public/media/thumbs/` (480 px); the full-size files in `public/media/` open on click.

## Content rules (from the owner)

- Every number or claim in copy must trace to `src/data/*.ts` or a cited source. No invented metrics.
- No em-dashes in visible copy (lint enforces it).
- The site's facts are also the Ask AI knowledge base: editing `src/data` changes what the chatbot says.

## Traps

- Next warns about multiple lockfiles (a stray `~/package-lock.json` exists). It is only a warning.
- `/api/ask` rate limit is in memory per server instance (10 per minute per IP). It resets on each deploy and is not shared across instances.
- Notes: front matter needs `title`, `date`, `summary`, `kind` (lesson | toolkit | story), optional `cover` + `cover_alt` (a file in `public/`, else the build fails). Note photos live in `public/notes/<slug>/`. A promise to readers ("I will write...", "coming soon", "not public yet") fails the build unless front matter has `allow_promises: true`, which needs the owner's approval. A bare URL alone on its own line becomes a link preview card; the page is fetched once at build time, and an offline or failed fetch gives a plain card instead of a broken build.
- The owner often keeps `next dev -p 3001` running. `npm run build` writes the same `.next/` folder and can break that dev server: check `lsof -iTCP:3001`, and skip the build or tell the owner to restart dev after it.
- Do not push from the wrong GitHub account: the repo belongs to `leechenwei`. Check `gh auth status` first.

Last verified: 2026-12-10
