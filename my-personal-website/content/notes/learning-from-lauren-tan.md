---
title: Fresh grads do not lack skill. We lack exposure.
date: 2026-12-09
summary: A short video showed me how one engineer works with AI every day. I tried her way, kept what worked for me, and now I study how other strong engineers work.
kind: story
tags: AI agents, learning, exposure
draft: false
---

I did not know who Lauren Tan was. I found her the way most people find anything now: I was swiping through [a short video clip](https://www.facebook.com/share/v/1DvNJMgpwe/) on social media.

She is a software engineer at xAI, now part of SpaceX, and is on the React Compiler core team ([her GitHub profile](https://github.com/poteto)). The clip says she worked at Cursor and Netflix before. The clip showed how she works with AI every day, and it looks like a cut from her talk at the AI Engineer conference.

I stopped swiping, and later watched the full talk:

https://www.youtube.com/watch?v=O_zcc6Xl12g

## What caught my attention

Most AI content is about how to write a better prompt. Hers was not. As I understood it, her question was bigger: **how can one person lead many AI agents, and still trust what they produce?**

Her answer was not "read every line the AI writes". It was a system:

- **Start with a goal that sounds almost delusional.** Then build the guardrails that make it safe to chase.
- **Trust proof, not words.** Checks that a machine runs (types, lint rules, tests) come first. Real evidence (screenshots, logs, real data) comes second. The AI saying "done" comes last.
- **Fix the mistake once, forever.** When the AI makes the same mistake twice, she does not write another reminder. She turns it into a rule that a machine checks, so the mistake becomes impossible.

## I tried it, but I did not copy it

I did not want to copy her. Her work and her scale are different from mine. So I asked myself one question: **does this really help me, or does it only sound smart?**

I tried it on my own projects:

- I wrote [my own workflow for AI coding](/notes/ai-skills-i-use#dev-loop-my-own): find the problem, list what could break, make the smallest change, then prove it works.
- When the AI kept putting em-dashes in my portfolio copy, I stopped asking it nicely. I added a lint rule. Now the build fails if one appears.
- Every change to my portfolio now runs automatic checks before it goes live.

**For me, it worked.** I spend less time reading code line by line, and more time checking evidence. I also feel more in control, not less.

## The bigger lesson: exposure

As a fresh grad, I do not think we lack technical skill. We can learn any framework. What we lack is **exposure**: seeing how strong engineers actually think and work, day to day.

One video changed how I work. So I asked: what if I studied more people like her, on purpose?

## Who I want to learn from next

Each of these people asks a different question about engineering with AI:

- **[Vijaye Raji](https://openai.com/index/vijaye-raji-to-become-cto-of-applications-with-acquisition-of-statsig/)** (CTO of Applications at OpenAI) **and Thibaut:** not "will AI replace engineers?", but "when every engineer leads AI agents, how must the whole company change?"
- **The OpenAI harness team:** they do not only write code. They build the harness that lets AI write production code safely. Their [harness engineering post](https://openai.com/index/harness-engineering/) says the product grew to about a million lines of code with no code written by hand.
- **[Addy Osmani](https://addyosmani.com):** not chasing the newest model, but asking how to stop AI from damaging the architecture.
- **[Matt Pocock](https://github.com/mattpocock/skills) and [Matt Palmer](https://www.ai.engineer/speakers/matt-palmer):** not selling prompts, but workflows and skills that turn one person's experience into something 100 people can use.

## If you are a fresh grad

Do not just follow people. Study one person who works in a way you admire. Try one idea on a real project. Then be honest: did it help you, or not? Keep what works, drop what does not, and adapt the rest to your own work.

## Sources

- Lauren Tan, [All Code Is Slop (Except Mine)](https://www.youtube.com/watch?v=O_zcc6Xl12g), AI Engineer conference talk. Everything above about her methods is my own understanding of this talk.
- Lauren Tan, [GitHub profile](https://github.com/poteto), for her current role.
- Ryan Lopopolo, OpenAI, [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/), 11 February 2026.
- OpenAI, [Vijaye Raji to become CTO of Applications](https://openai.com/index/vijaye-raji-to-become-cto-of-applications-with-acquisition-of-statsig/), 2 September 2025.
