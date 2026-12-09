---
title: The AI skills I use, and what the proof says
date: 2026-12-09
summary: A short list of the agent skills in my Claude Code setup. For each one, what it does and what its own repo shows as proof, with links so you can check.
kind: toolkit
tags: Claude Code, agent skills, tools
draft: false
---

A **skill** is a folder of instructions (and sometimes scripts) that a coding agent loads when a task needs it. There are thousands of them now. These are the ones in my setup. For each one I give a short description and the proof its own repo shows. Numbers come from the authors, so follow the link and judge for yourself.

## Ponytail

Makes the agent act like a lazy senior developer: **the smallest change that fully solves the task.** Before it writes code, it checks what the codebase, the browser or the standard library already gives. The README's example: a date picker that took 335 lines without the skill took 10 lines with it.

**Proof (the author's benchmark):** 39 tasks in Claude Code, the same agent with and without the skill, 5 runs each. Result: 53% less code, 45% fewer tokens, 26% lower cost and 41% less time. And 98% of risky logic shipped with a test, against 68% without it.

https://github.com/DietrichGebert/ponytail

## Graphify

Turns a codebase into a **knowledge graph** that the agent can query instead of searching file by file. Code is parsed locally with tree-sitter, so building the graph for code uses no AI model and nothing leaves your machine.

**Proof (the repo's benchmarks):** on a real ERPNext codebase (a small test of 6 questions), graph answers covered 82.0% of the key facts, against 70.8% for plain grep and file reading. Building the code graph costs 0 LLM credits.

https://github.com/Graphify-Labs/graphify

## Impeccable

A design skill that sets **"the bar for what you ship"** with AI agents. It removes generic AI-looking design, improves what is there, and checks the result with `critique` and `audit` commands. It also takes real screenshots, so the agent looks at the page instead of guessing.

**Proof:** no benchmark numbers. The proof is in the work: this blog was designed and checked with it. It works with about 20 coding tools.

https://github.com/pbakaus/impeccable

## UI UX Pro Max

A design knowledge base for agents. It generates a design system for your project from a large searchable library: 80 UI styles, 194 color palettes, 74 font pairings and 141 UX guidelines.

**Proof:** the size and depth of its library.

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

## Taste Skill

Aims to make agents build company websites that look professional, not like a generic landing page. It picks one palette and font pairing per page, uses real photos and real icons, and checks the result in a real browser before it finishes.

**Proof:** the example pages in the repo, each built from a single brief.

https://github.com/Leonxlnx/taste-skill

## last30days

Searches what people said in the **last 30 days** across Reddit, X, YouTube, Hacker News, GitHub and more, then ranks it by real engagement (upvotes, likes, views). I use it to check that a library or approach is still current before I choose it.

**Proof:** it was GitHub's number 1 trending repository of the day.

https://github.com/mvanhorn/last30days-skill

## Lark CLI skills

The **official** command line tool from Lark (Feishu), built for humans and AI agents. It covers Messenger, Docs, Base, Sheets, Calendar, Mail, Tasks and Meetings, with 200+ commands and 20+ agent skills. I use it at work to automate Lark Base.

https://github.com/larksuite/cli

## ECC (Everything Claude Code), with a warning

A full engineering system for agents: 72 agents, 328 skills, plus hooks, rules and memory. Its loop is **plan, test, implement, review, verify, remember, improve.**

**My warning:** ECC and Ponytail pull in different directions. ECC adds process (planning, reviews, many agents). Ponytail removes everything that is not needed. When both are always on, the agent gets two sets of instructions about how much to do, and the result is hard to predict. Pick one as your default. I chose Ponytail, and I take single ideas from ECC when I need them.

https://github.com/affaan-m/ECC

## dev-loop (my own)

My own workflow skill, built after I studied [Lauren Tan's way of working](/notes/learning-from-lauren-tan). For every non-trivial task it goes: **classify the task, gather evidence, check what could break, make the smallest change, prove it works, and turn repeated mistakes into automatic checks.** It works with three small helper skills: `correct`, `blast-radius` and `verification-skill`.

**Proof:** my own work, not an outside benchmark. Two checks on this blog came from its last step, where a repeated mistake becomes an automatic check: the build blocks em-dashes, and it blocks promises I did not approve.

## How to choose

Do not install everything. A skill you never use still adds noise to every session. Install one, use it on real work for a week, and keep it only if you can point to something it changed.
