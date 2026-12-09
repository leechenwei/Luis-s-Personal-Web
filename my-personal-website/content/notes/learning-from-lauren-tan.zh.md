---
title: 应届生缺的不是技术，是眼界。
date: 2026-12-09
summary: 一个短视频让我看到一位工程师每天怎么和 AI 一起工作。我试了她的方法，留下对我有用的部分，现在我会刻意去研究其他优秀工程师的工作方式。
kind: story
tags: AI agents, 学习, 眼界
draft: false
---

我本来不知道 Lauren Tan 是谁。我认识她的方式，和现在大多数人认识任何东西一样：我在社交媒体上刷到了[一个短视频](https://www.facebook.com/share/v/1DvNJMgpwe/)。

她是 xAI（现在是 SpaceX 的一部分）的软件工程师，也是 React Compiler 核心团队的成员（[她的 GitHub 主页](https://github.com/poteto)）。视频里说她之前在 Cursor 和 Netflix 工作过。这个视频展示了她每天怎么和 AI 一起工作，看起来是她在 AI Engineer 大会演讲的片段。

我停下来不刷了，后来看完了完整的演讲：

https://www.youtube.com/watch?v=O_zcc6Xl12g

## 吸引我的地方

大多数 AI 内容都在讲怎么写更好的 prompt。她的不是。按我的理解，她问的是一个更大的问题：**一个人怎么带领很多 AI agents，同时还能信任它们的产出？**

她的答案不是「把 AI 写的每一行都读一遍」，而是一套系统：

- **先定一个听起来几乎疯狂的目标。** 然后建好护栏，让追这个目标变得安全。
- **相信证据，不相信说法。** 机器能跑的检查（类型、lint 规则、测试）排第一。真实证据（截图、日志、真实数据）排第二。AI 说「完成了」排最后。
- **一个错误只修一次，永远修好。** 当 AI 第二次犯同一个错，她不会再写一条提醒，而是把它变成机器会检查的规则，让这个错误不可能再发生。

## 我试了，但我没有照抄

我不想照抄她。她的工作和规模都和我不同。所以我只问自己一个问题：**这真的对我有帮助，还是只是听起来很厉害？**

我在自己的项目上试了：

- 我写了[自己的 AI 编程工作流](/notes/ai-skills-i-use#dev-loop-my-own)（英文）：找到问题，列出可能会坏的地方，做最小的改动，然后证明它有效。
- 当 AI 一直在我的作品集文案里加破折号时，我不再好好地请它别加，而是加了一条 lint 规则。现在只要出现一个，构建就会失败。
- 现在我作品集的每一个改动，上线之前都会跑自动检查。

**对我来说，它有效。** 我花更少的时间逐行读代码，花更多时间检查证据。我也觉得自己更有掌控感，而不是更少。

## 更大的收获：眼界

作为应届生，我不觉得我们缺技术。任何框架我们都学得会。我们缺的是**眼界**：看到优秀的工程师每天真正是怎么思考、怎么工作的。

一个视频改变了我的工作方式。所以我问自己：如果我刻意去研究更多像她这样的人呢？

## 接下来我想学习的人

这些人各自在问一个关于「用 AI 做工程」的不同问题：

- **[Vijaye Raji](https://openai.com/index/vijaye-raji-to-become-cto-of-applications-with-acquisition-of-statsig/)**（OpenAI 应用部门 CTO）**和 Thibaut：** 不问「AI 会不会取代工程师」，而是问「当每个工程师都在带领 AI agents，整个公司要怎么改变？」
- **OpenAI 的 harness 团队：** 他们不只是写代码，而是在搭建让 AI 能安全写出生产代码的 harness。他们的 [harness engineering 文章](https://openai.com/index/harness-engineering/)说，这个产品长到了大约一百万行代码，没有一行是人手写的。
- **[Addy Osmani](https://addyosmani.com)：** 不追最新的模型，而是问怎么防止 AI 把架构写坏。
- **[Matt Pocock](https://github.com/mattpocock/skills) 和 [Matt Palmer](https://www.ai.engineer/speakers/matt-palmer)：** 不卖 prompt，而是把一个人的经验变成 100 个人都能用的工作流和技能。

## 如果你也是应届生

不要只是关注别人。找一个你欣赏其工作方式的人，认真研究。在真实项目里试一个想法。然后诚实地问自己：它有没有帮到你？有用的留下，没用的放掉，其余的按你自己的工作去调整。

## 参考来源

- Lauren Tan，[All Code Is Slop (Except Mine)](https://www.youtube.com/watch?v=O_zcc6Xl12g)，AI Engineer 大会演讲。上文关于她方法的内容，都是我对这场演讲的个人理解。
- Lauren Tan，[GitHub 主页](https://github.com/poteto)，用于她目前的职位。
- Ryan Lopopolo，OpenAI，[Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/)，2026 年 2 月 11 日。
- OpenAI，[Vijaye Raji to become CTO of Applications](https://openai.com/index/vijaye-raji-to-become-cto-of-applications-with-acquisition-of-statsig/)，2025 年 9 月 2 日。
