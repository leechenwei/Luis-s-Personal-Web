---
title: 我的 AI 配置：一个主力工具，四个聊天应用
date: 2026-12-09
summary: Claude Code 是我做开发的地方，在云端，也在我的终端里。四个聊天应用是我思考、搜索和玩的地方。这里写了每个工具的用途，以及我怎么控制成本。
kind: toolkit
tags: Claude Code, 配置, AI 工具
draft: false
---

常有人问我用哪个 AI。诚实的答案是：一个主力工具用来开发，四个聊天应用用来做其他事。每个都有自己的分工。

## Claude Code：我开发的地方

Claude Code 是我的主力工具。我用两种方式使用它。

**在云端。** [Claude Code 网页版](https://code.claude.com/docs/en/claude-code-on-the-web)跑在云端，不在我的电脑上。通过 [MCP 连接器](https://code.claude.com/docs/en/mcp)，它可以连到我的 GitHub repo、Supabase 和其他服务。它能自己跑[定时任务](https://code.claude.com/docs/en/web-scheduled-tasks)，我也能在手机上查看进度。实际上，这意味着我在哪里都能工作。

**在我的终端里。** 处理放在我电脑上的文件时，我用 Claude Code 命令行。它在我的本地项目上工作，并加载我自己的[技能](/notes/ai-skills-i-use/zh)。

**模型。** 目前我几乎所有事情都用 Claude Opus 5.5。

## 控制成本

每个小任务都用最强的模型，就像请一位资深工程师去改一个变量名。有两种方法可以避免：

- **Claude Code 自带：** [subagent](https://code.claude.com/docs/en/sub-agents) 可以跑在更快、更便宜的模型上（例如 Haiku），主对话仍然用强模型。官方文档把它列为控制成本的方法。
- **Ruflo：** 一个开源的 harness，把工作分成三层来分配。简单的代码修改完全跳过 AI 模型，中等任务交给 Haiku 或 Sonnet，只有复杂的工作才交给 Opus。它的 README 写着 API 成本最多可降低 75%。

https://github.com/ruvnet/ruflo

## 聊天应用：我思考的地方

写代码之外，我在四个聊天应用之间切换：

| 应用 | 我用它来做什么 |
|---|---|
| **Meta AI** | 我每天讨论想法和做研究的伙伴。它会反驳我，而不是什么都顺着我说。 |
| **DeepSeek** | 所有中文相关的事，还有关于星座和算命的有趣问题。 |
| **ChatGPT** | 非常快速的搜索。 |
| **Gemini** | 需要上传很多照片的时候。 |

## 为什么用这么多应用？

心情是一部分原因。但最主要的原因是：**每个应用给我的是不同公司的最新模型。** 新模型一出来，我当天就能试，自己判断，而不是去读别人怎么评价。
