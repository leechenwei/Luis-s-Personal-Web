---
title: 我在用的 AI 技能，以及证据怎么说
date: 2026-12-09
summary: 我的 Claude Code 里装的 agent 技能清单。每一个都写了它做什么，以及它自己的 repo 拿出了什么证据，附上链接让你自己查证。
kind: toolkit
tags: Claude Code, agent 技能, 工具
draft: false
---

**技能（skill）** 是一个装着说明（有时还有脚本）的文件夹，编程 agent 在任务需要时会加载它。现在已经有成千上万个了。下面是我在用的。每一个我都写了简短介绍，以及它自己的 repo 给出的证据。数字来自作者本人，所以请点链接，自己判断。

## Ponytail

让 agent 像一个「懒惰的资深工程师」：**用最小的改动完整解决问题。** 写代码之前，它会先看代码库、浏览器或标准库里已经有什么。README 里的例子：一个日期选择器，没有这个技能要写 335 行，有了它只要 10 行。

**证据（作者的基准测试）：** 在 Claude Code 里跑 39 个任务，同一个 agent 分别用和不用这个技能，每个跑 5 次。结果：代码少 53%，token 少 45%，成本低 26%，时间少 41%。而且 98% 的高风险逻辑附带了测试，不用它时只有 68%。

https://github.com/DietrichGebert/ponytail

## Graphify

把代码库变成一张**知识图谱**，让 agent 直接查询，而不是一个文件一个文件地搜。代码用 tree-sitter 在本地解析，所以为代码建图不需要 AI 模型，也没有任何东西离开你的电脑。

**证据（repo 的基准测试）：** 在一个真实的 ERPNext 代码库上（6 个问题的小测试），图谱的答案覆盖了 82.0% 的关键事实，单纯用 grep 和读文件是 70.8%。为代码建图消耗 0 个 LLM 额度。

https://github.com/Graphify-Labs/graphify

## Impeccable

一个设计技能，给用 AI agents 做出来的东西定下**「上线的标准」**。它会去掉那种千篇一律的 AI 风格设计，改进现有的部分，并用 `critique` 和 `audit` 命令检查结果。它还会截真实的屏幕截图，让 agent 真正看到页面，而不是靠猜。

**证据：** 没有基准数字。证据就在作品里：这个博客就是用它设计和检查的。它支持大约 20 种编程工具。

https://github.com/pbakaus/impeccable

## UI UX Pro Max

一个给 agents 用的设计知识库。它从一个很大的可搜索资料库里，为你的项目生成一套设计系统：80 种 UI 风格、194 套配色、74 组字体搭配、141 条 UX 准则。

**证据：** 资料库的规模和深度。

https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

## Taste Skill

目标是让 agents 做出看起来专业的公司网站，而不是千篇一律的落地页。它为每个页面选一套配色和字体搭配，使用真实照片和真实图标，并在完成前用真实浏览器检查结果。

**证据：** repo 里的示例页面，每一个都是从一份简单需求做出来的。

https://github.com/Leonxlnx/taste-skill

## last30days

搜索**最近 30 天**里大家在 Reddit、X、YouTube、Hacker News、GitHub 等平台上说了什么，然后按真实互动（点赞、喜欢、观看）排序。我用它来确认一个库或方法在我选择之前是否仍然是主流。

**证据：** 它曾是 GitHub 当日热门榜第 1 名的 repo。

https://github.com/mvanhorn/last30days-skill

## Lark CLI 技能

Lark（飞书）**官方**的命令行工具，为人类和 AI agents 而做。它覆盖消息、文档、多维表格、表格、日历、邮箱、任务和会议，有 200 多个命令和 20 多个 agent 技能。我在工作中用它来自动化飞书多维表格。

https://github.com/larksuite/cli

## ECC（Everything Claude Code），附一个提醒

一整套给 agents 用的工程系统：72 个 agents、328 个技能，还有 hooks、规则和记忆。它的循环是**计划、测试、实现、审查、验证、记住、改进。**

**我的提醒：** ECC 和 Ponytail 的方向是相反的。ECC 加流程（计划、审查、很多 agents），Ponytail 去掉一切不需要的东西。两个都常开时，agent 会收到两套「该做多少」的指令，结果很难预测。选一个当默认。我选了 Ponytail，需要时再从 ECC 借单个想法。

https://github.com/affaan-m/ECC

## dev-loop（自己写的）

我自己的工作流技能，是在研究了 [Lauren Tan 的工作方式](/notes/learning-from-lauren-tan/zh)之后做的。每个不简单的任务，它都按这个顺序走：**判断任务类型，收集证据，检查可能会坏的地方，做最小的改动，证明它有效，再把重复出现的错误变成自动检查。** 它和三个小帮手技能一起用：`correct`、`blast-radius` 和 `verification-skill`。

**证据：** 我自己的工作，不是外部基准测试。这个博客上的两项检查，就来自它的最后一步，也就是把重复的错误变成自动检查：构建时会拦下破折号，也会拦下我没批准的承诺。

## 怎么选

不要什么都装。一个你从来不用的技能，依然会在每次对话里增加噪音。装一个，在真实工作里用一周，只有当你能指出它改变了什么，才留下它。
