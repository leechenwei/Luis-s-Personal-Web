---
title: Problem first: two ideas I killed
date: 2026-12-09
summary: AI makes building fast, so the expensive mistake is building the wrong thing. Five questions I ask before I write code, and two ideas that failed them.
kind: lesson
tags: product thinking, AI agents
cover: /notes/agent-control-room/city.webp
cover_alt: Agent Control Room, a 3D city where each Claude Code session is an office building
draft: false
---

With AI agents I can build a working app in an afternoon. That makes one mistake much cheaper to make and much easier to miss: **building something nobody needs, including me.**

So I do not start a solution until I can answer one question. **What problem am I solving, and is it painful enough?**

## The five questions

This is the short version. The full list is in [the questions I ask before I build anything](/notes/before-i-build).

1. **Who feels the pain, and how often?**
2. **What do they do today, and what does it cost?** Time, money or errors.
3. **What is the goal?** One sentence about the outcome, not the feature.
4. **What must not break?** Data, logins, money, other users.
5. **How will I prove it worked?** Tests and real evidence first, my own opinion last. I learnt this order from [Lauren Tan](/notes/learning-from-lauren-tan).

## Idea 1: Agent Control Room (built, then killed)

I built a 3D dashboard to watch my AI coding sessions. Each session became an office in a small city, and each AI helper walked in as an employee.

![A close view of one office: a team lead and two developers inside, with a sign that says LUISL-F5](/notes/agent-control-room/office.webp "One session as an office. The team lead is the main Claude, and each helper it starts walks in as a developer.")

It looked great. Then I used it, and every click started a **new** session instead of continuing my current one. That broke my flow.

The honest answers: I rarely run more than two sessions at once, and the terminal already lets me continue a session. **The pain was small, and the tool made it worse.** I stopped using it.

## Idea 2: a public "share your thoughts" app (killed before any code)

I wanted a place to share what I learn. My first idea was a public app where anyone could post their thoughts. Then I asked the questions. The market already has many apps like this. It was not my pain. And an app like this means spam, moderation and an empty feed on day one.

**It did not justify my time.** What I actually needed was a quiet place to write. You are reading it.

## What I learnt

The second kill was better than the first, because it cost zero hours. Asking "is it painful enough?" before building is the cheapest bug fix there is.
