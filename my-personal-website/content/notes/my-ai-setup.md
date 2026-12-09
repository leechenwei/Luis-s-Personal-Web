---
title: My AI setup: one main tool, four chat apps
date: 2026-12-09
summary: Claude Code is where I build, in the cloud and in my terminal. Four chat apps are where I think, search and play. Here is what each one is for, and how I keep the cost down.
kind: toolkit
tags: Claude Code, setup, AI tools
draft: false
---

People ask which AI I use. The honest answer: one main tool for building, and four chat apps for everything else. Each one has a job.

## Claude Code: where I build

Claude Code is my main tool. I use it in two ways.

**In the cloud.** [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web) runs in the cloud, not on my laptop. Through [MCP connectors](https://code.claude.com/docs/en/mcp) it can reach my GitHub repos, Supabase and other services. It can run [scheduled tasks](https://code.claude.com/docs/en/web-scheduled-tasks) on its own, and I can check on it from my phone. In practice this means I can work from anywhere.

**In my terminal.** For work on files that live on my laptop, I use the Claude Code CLI. It works on my local projects, with my own [skills](/notes/ai-skills-i-use) loaded.

**The model.** Today I use Claude Opus 5.5 for almost everything.

## Keeping the cost down

Using the strongest model for every small task is like asking a senior engineer to rename a variable. Two ways to avoid that:

- **Built into Claude Code:** a [subagent](https://code.claude.com/docs/en/sub-agents) can run on a faster, cheaper model such as Haiku, while the main session keeps the strong model. The docs describe this as a way to control cost.
- **Ruflo:** an open-source harness that routes work across three tiers. Simple code edits skip the AI model completely, medium tasks go to Haiku or Sonnet, and only complex work goes to Opus. Its README reports up to 75% lower API cost.

https://github.com/ruvnet/ruflo

## Chat apps: where I think

Outside coding, I switch between four chat apps:

| App | What I use it for |
|---|---|
| **Meta AI** | My daily thinking partner for ideas and research. It pushes back on me instead of agreeing with everything I say. |
| **DeepSeek** | Anything in Chinese, and fun questions about the zodiac and fortune telling (算命). |
| **ChatGPT** | Very quick searches. |
| **Gemini** | When I need to upload many photos. |

## Why so many apps?

Mood is part of it. But the main reason: **each app gives me a different company's newest model.** When a new model comes out, I can try it the same day and judge it myself, instead of reading what other people think about it.
