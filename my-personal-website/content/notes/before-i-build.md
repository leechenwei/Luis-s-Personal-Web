---
title: The questions I ask before I build anything
date: 2026-12-09
summary: My checklist for any project, wherever I work. First the business questions that decide if it is worth building. Then the questions for the AI part, and how I debug it when it fails.
kind: lesson
tags: framework, product thinking, AI systems
draft: false
---

One of the biggest lessons I took from working in industry: **the code is rarely the hard part.** The hard part is knowing that you are building the right thing, and proving it works. So I use the same checklist wherever I go.

## Part 1: Is it worth building?

I do not start a solution until these have answers.

### The problem

- What problem am I solving? **Is it painful enough?**
- Who is the user, and **who pays** for it? They are often not the same person.
- Why now?

### The cost

- How long will it take? **Does it justify my time and the cost?**
- What resources do I need?
- What data do I need, and **do I have permission to use it?** Who owns the data, and what privacy rules apply?

### The proof

- How do I measure success? **Can I justify the outcome with data?**
- Why B and not A? What is the advantage?
- Why does it need proof? Because "it looks fine" is not a result.

### The landscape

- What is my SWOT against the current stakeholders and outside options?
- Does the company **already have this** internally? Does the region already have it?
- If it exists, what do I do differently?

### The risk

- What happens if it fails? What is my rollback, and what is my kill switch?
- Will people actually use it? **Can they learn it in 60 seconds?**
- Who owns it after me?

## Part 2: The AI part

If the project passes Part 1, I ask one more question first: **do I need AI at all?** Could a rule, a search or a form solve it more cheaply? If yes, that is the better answer.

If it does need AI, I build the system in this order:

1. **Build:** prompt, knowledge base, retrieval (RAG), model choice.
2. **Protect:** guardrails, security, privacy and data ownership.
3. **Watch:** monitoring, logs, evaluation against a golden dataset, and data drift.
4. **Run:** cost per use, scale, performance, reliability, maintainability, usability.

**Cost per use** gets its own line, because an AI feature that costs more per answer than it earns is a problem no matter how good the answers are.

Three checks I never skip, each one from my [RAG project](/projects/agentic-rag):

- **Measure a baseline first.** I compared four setups (meaning search only, keyword search only, both combined, and both plus a reranker) before I chose one. Without a baseline, "better" has no meaning.
- **Check the judge.** When an AI grades the answers, I prove the judge is right first. I tested mine against 12 answers I labelled by hand, 6 of them with planted mistakes.
- **Close the feedback loop.** Any wrong answer from the chat can become a new test case in one click, so each mistake makes the test set stronger.

## Part 3: When it fails, debug in small steps

Garbage in, garbage out. When an AI answer is wrong, I do not change the model first. I break the pipeline into steps and check each one in order, starting from the input:

1. **Input:** is the source document clean and complete?
2. **Parsing:** did the text come out right, with tables and headings intact?
3. **Chunking:** is the answer split across two chunks, or buried in a huge one?
4. **Embedding and retrieval:** did the right chunk come back in the top results?
5. **Ranking:** was it near the top, or pushed down?
6. **Prompt:** did the model actually receive the right context?
7. **Generation:** did the model use the context, or ignore it?
8. **Guardrails:** did a filter block or change a good answer?

The first step that fails is where the fix belongs. My [RAG case study](/projects/agentic-rag) shows how I measure the retrieval steps with real numbers.

## Why a checklist

Each question costs a minute. Skipping one can cost weeks, or a system that nobody uses. I wrote about two ideas this checklist stopped in [Problem first](/notes/problem-first).
