---
title: A design system for AI agents
summary: I gave coding agents a skill and an MCP server for my design system, then ran 180 tests to see which one helps.
role: Design systems & evaluation
year: "2026"
order: 3
outcome: "A 400-word skill took design fidelity from 74% to 100% on tasks it was not tuned on, at about a third less cost over all tasks. The MCP server showed no gain, and the skill made one task worse."
draft: true
---

![The same screen built by the same model on a desktop. Without help, the content starts far to the left and the show has no card. With the skill, it sits in a centered column and the show is on a white card with one tighter corner](./setlist/before-after.png)

## Problem

setlist is my app for logging concerts, with its own tokens and ten shared components. Inside the app, coding agents get the look mostly right, because they can copy the screens around them. In a new project with only the design system installed, that help is gone: the screens build, pass lint and use the right components, but they don't look like setlist.

Two fixes are popular: a **skill**, a short text file the agent reads, and an **MCP server**, tools it can call to look up components and tokens. I built both, and wanted to know if either one works.

## Hardest design decision: what counts as good

My first checks were pass or fail: the screen builds, passes lint, uses real tokens, reuses the right components, has no accessibility errors and does what the task asks. In my first trials, agents with no help passed nearly all of them, so those checks could not show an improvement.

What was missing was the look. I went through the app and turned four of its habits into measurements:

- content stays in one narrow, centered column, even on desktop;
- the side margin on a phone is 16 or 20 pixels;
- the page title uses one of three sizes;
- cards have a tighter bottom-left corner.

I call the share of habits a screen keeps its **fidelity**, and report it apart from pass or fail.

## How it was tested

- **Tasks:** 15 small screens. Ten were for tuning the skill. Five were held out: no agent ran them until the final test.
- **Setup:** Claude Haiku 5.5 in an empty Next.js app with only the design system installed, so it could not copy existing screens.
- **Runs:** four conditions, 15 tasks, three times each, in shuffled order. 180 runs for $2.08.
- **Rules set first:** the tasks, checks and analysis were fixed before the final test.

## Results

| | Passed | Fidelity | Held-out fidelity | Cost per run |
| --- | --- | --- | --- | --- |
| No help | 43/45 | 65% | 74% | $0.014 |
| Skill | 41/45 | 100% | 100% | $0.009 |
| MCP | 44/45 | 69% | 71% | $0.013 |
| Both | 42/45 | 99% | 98% | $0.010 |

**The skill worked.** On the held-out tasks it added 26 points of fidelity (95% interval: 17 to 33). Every agent that had it opened it, without being told to.

**The MCP server showed no gain in fidelity.** Fewer than half of the agents that had it used it. In an early trial, two agents read that all 14 cards in the app had the tight corner, and still drew even ones. The server gave them a fact. The skill gave them a rule.

**Neither changed how many screens passed.** The differences are too small to tell from chance.

## What got worse

One held-out task asks the agent to repair a form and show "Saved" at the end. With the skill, five of six runs failed it. Without the skill, none did.

![The same form after saving. Without help, "Saved" is near-black. With the skill, it is a light green that is hard to read](./setlist/contrast.png)

The agents picked `text-feedback-success`. The name sounds right, but that green has a contrast of 1.8:1 on white, and text needs 4.5:1. The skill never mentions the token, and I don't know why it leads there. The deeper fault is in the design system: it offers a text color that can't be used for text.

The fidelity score was 100% on every one of those failures. It took a separate accessibility check to see them.

## What this does not prove

- The skill teaches the same habits the score measures, so some gain was expected. The open questions were how much, and whether it held on new tasks.
- Five held-out tasks, one model and one app are a small sample.
- The tasks, the checks, the skill and the server all came from the same place: I directed the work, and Claude Code wrote most of it.
- Eight runs were cut off before they had a score, by faults in my test runner and one restart, and were run again.

## What I'd do next

Fix the green first, so the wrong choice isn't there to make. Then run the same tests on a larger model and more unseen tasks. I'd keep the skill, and keep the MCP server only if it earns its place on a larger system.
