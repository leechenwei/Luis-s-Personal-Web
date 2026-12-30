---
title: I got tired of fixing the same bug, so I built Pepijat
date: 2026-12-30
summary: AI fixes a bug today and writes it again next week. Pepijat is my open-source Claude Code plugin that remembers each fixed bug and warns Claude when it comes back.
kind: story
tags: Claude Code, open source, agent skills
cover: /notes/pepijat/banner.webp
cover_alt: The Pepijat logo, a white bug held down by an orange pin
draft: false
---

Do you keep prompting AI to fix the same bug, over and over again?

I did. I explained the problem, Claude fixed it, and I moved on. A few days later, in a new chat, the same bug was back. A new chat does not remember what the last one learnt.

So I built **Pepijat**. It is Malay for "bug".

https://github.com/leechenwei/pepijat

## Fix it once

I wanted one setup, and then nothing to think about. So you prompt as usual:

1. You say "this total is wrong, imported orders are counted twice".
2. Claude fixes it.
3. Pepijat saves the bug by itself, on your computer.
4. Next time Claude writes the same bug, Pepijat warns it, and Claude fixes it in the same reply.

![The same request, twice. Without Pepijat the total is RM 33,000. With Pepijat, Claude gets a warning, adds one filter, and the total is RM 30,000](/notes/pepijat/demo.webp "The same request, with and without Pepijat. The wrong total gives no error, so nobody notices.")

The bugs that matter most are the quiet ones. A wrong total does not crash. It just looks like a normal number.

## "But does it use more tokens?"

This was the first question I had to answer. If it remembers a thousand bugs, does Claude have to read a thousand bugs in every chat?

No. **Claude never reads the list.** A small script on your computer compares the saved bugs with the file that Claude just edited. Only a match goes into the chat.

| Saved bugs | Added to the chat when nothing matches | Time per edit |
|---|---|---|
| 3 | 0 characters | 0.04 s |
| 1,003 | 0 characters | 0.09 s |

## Proof before opinion

I ask for [proof instead of the word "done"](/notes/learning-from-lauren-tan), so my own tool gets the same treatment. I gave Claude the same request 5 times for each setup, in a small shop app with a rule that the code does not show. Then the code it wrote was run and checked.

| Setup | Checks passed |
|---|---|
| Nothing | 5 of 15 |
| The rule written in `CLAUDE.md` | 14 of 15 |
| Pepijat | **15 of 15** |

The middle row taught me the most. For one rule, a good note works almost as well. The difference is who does the work: a note is something you must remember to write, in every project. Pepijat writes it for you, and checks the code **after** it is written.

## It found a bug in my own app

I ran it on the app I use to track my own money. It found that on my laptop, "this month" started one day early, so spending on 30 November was counted in December. There was no error message.

## What I learnt

- **Start from your own pain.** I have [killed ideas](/notes/problem-first) because the pain was small. This one kept coming back.
- **The best tool is one you forget is there.** Each extra step I removed made it better.
- **Say what it does not do.** Pepijat is not a code review, and it does not make an app secure. It remembers what you already paid for once.

It is free and open source, and it works on Mac, Windows and Linux. If your AI keeps writing the same bug, [tell me which one](https://github.com/leechenwei/pepijat/issues/new/choose).
