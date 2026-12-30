---
title: Teaching AI to follow a design
summary: AI can build a screen that works but looks wrong. I tried two ways to teach it my app's style, and compared them on 180 screens.
role: Design systems & testing
year: "2026"
date: 2026-12-30
order: 3
outcome: "One short page of written rules made the AI's screens match my app's style, and cost about a third less. A more complex tool made no clear difference. The rules also made one task worse."
draft: false
---

![A list of concerts made with no help. The title is small, the list is wider than the dashed lines, and the concerts are plain lines of text](./teaching-ai-design/list-no-help.png)
![The same list made with the rules. The title is large, everything fits between the dashed lines, and each concert has its own white card](./teaching-ai-design/list-with-rules.png)

*The same AI made both screens. For the second one, it had read my page of rules first.*

What was missing with no help:

1. The title is smaller than my rules ask for on a list.
2. The list is too wide. The dashed lines show the column my app uses.
3. The concerts are plain lines. In my app, each one has its own card.

## The problem

setlist is my app for keeping a list of the concerts you go to. Like most apps, it has a style of its own: certain colors, buttons, text sizes and spacing. Designers call this set of shared pieces a **design system**. It is a bit like a box of building blocks, made so that every screen looks like part of the same app.

![Some of the blocks: four colors, two text sizes, three buttons and three concert cards](./teaching-ai-design/blocks.png)
![The home screen of the app, made with the same colors, text sizes, button and cards](./teaching-ai-design/blocks-screen.png)

*The first picture shows some blocks from my box. The second shows a screen made with them. I draw both in a design tool called Penpot before writing any code. You can [look inside the box here](https://design.penpot.app/?screen=viewer&file-id=7d3e61e0-34c6-81f6-8009-068452aef861&page-id=7d3e61e0-34c6-81f6-8009-068452aef862&section=interactions&index=0&share-id=b6314a1f-8f01-4886-9887-2374782abe4a).*

Today, AI can write the code for a new screen. I gave an AI my box of blocks and asked for some screens. They worked, and they used the right blocks. But they didn't look like my app.

The AI had the blocks. Nobody had told it how I put them together.

## Two ways to help

**A page of rules.** One page of plain text that the AI reads before it starts. For example, it says to keep everything in one narrow column in the center. In AI tools, this is called a *skill*.

**A lookup tool.** A small program the AI can ask questions, such as "Which buttons exist?" or "Where is this card used?" This is called an *MCP server*.

Many teams are building these now. I wanted to know if they really help.

## The hard part: measuring "looks right"

First, I checked simple things. Does the screen open? Do the buttons work? Can people read the text? The AI passed almost every time, even with no help. So these checks could not tell me if my two ideas made anything better.

I needed to measure the look. I studied my app and found four habits that a computer can check:

- Everything sits in one narrow column in the center.
- On a phone, the space at the sides is always one of two sizes.
- The main title is always one of three sizes.
- Cards have three round corners and one that is almost square.

The more of these habits a screen follows, the higher its **style score**. 100% means it follows all of them.

## The test

I wrote down 15 small jobs, such as "make a screen to invite a friend". The AI did each job in four ways: with no help, with the rules, with the lookup tool, and with both. It did everything three times, because AI gives a different answer each time.

That makes 180 screens. All of them together cost $2.08.

I used ten of the jobs while I was writing the rules. I kept the other five hidden until the final test. It is like an exam: if you have already seen the questions, a good grade doesn't prove much.

## What happened

| | Style score | Style score, hidden jobs | Screens that passed the simple checks | Cost per screen |
| --- | --- | --- | --- | --- |
| No help | 65% | 74% | 43 of 45 | 1.4¢ |
| Rules | 100% | 100% | 41 of 45 | 0.9¢ |
| Lookup tool | 69% | 71% | 44 of 45 | 1.3¢ |
| Both | 99% | 98% | 42 of 45 | 1.0¢ |

**The rules worked.** The screens followed my app's style, even in the five hidden jobs.

Here is a second example, on a phone:

![An empty list made with no help. The title is small and the card has four round corners](./teaching-ai-design/card-no-help.png)
![The same screen made with the rules. The title is larger and the bottom-left corner of the card is almost square](./teaching-ai-design/card-with-rules.png)

1. The title is too small again.
2. All four corners of the card are round. In my app, the bottom-left one is almost square. It is a small detail, but it is on almost every card, so you notice when it is gone.

I chose these two examples because the differences are easy to see. Both come from the ten jobs I used while writing the rules. In both, the AI made the numbered mistakes in all three tries with no help, except for the title, which it got right once.

**The lookup tool made no clear difference to the style.** More than half of the time, the AI didn't use it. In an early try, it even read that all 14 cards in my app had the special corner, and then made normal ones. Knowing a fact is not the same as being told what to do.

**Neither one made more screens pass the simple checks.** Those small differences could be luck.

## What got worse

In one hidden job, the AI had to fix a form and show the word "Saved" at the end. With the rules, five of six tries failed. Without them, none did.

![The same form, after saving. Without help, the word Saved is almost black. With the rules, it is light green and hard to read](./teaching-ai-design/contrast.png)

*Look at the word "Saved". On the right, it is hard to read.*

The AI chose a green from my design system called "success". The name sounds perfect for this. But that green is too light for text, and many people would struggle to read it.

Later, I ran this job 18 more times with the same green. With the rules, 11 of 12 tries failed. This time, 3 of 6 failed without them too. So the AI can make this mistake on its own, but the rules made it much more common.

My rules never mention this green, and I don't know why they led the AI to it. But part of the mistake is mine: my box had a block with a good name and no warning.

These screens still got a style score of 100%. **A screen can match the style and still be hard to use.** That is why I needed both kinds of checks.

## Fixing the green

After the test, I fixed the block. I work the same way for most choices about the look: put a few options side by side, pick one, and only then change the code.

![The word Saved in four greens. The old green is hard to read. Options A, B and C are darker and easy to read](./teaching-ai-design/green-options.png)

*The number shows how much the word "Saved" stands out from the white card behind it. For text this size, it should be at least 4.5.*

All three new greens are easy to read. I chose A because it is the closest to the old one. B looks too much like the yellow-green of my main button, and C is closer to blue.

I also added an automatic check. If someone makes this green too light again, person or AI, the check fails.

Then I ran the same job again with the new green. This is how many tries failed, counting every run of this job:

| | Old green | New green |
| --- | --- | --- |
| With the rules | 16 of 18 | 0 of 12 |
| Without the rules | 3 of 12 | 0 of 6 |

With the new green, the AI picked this block in all 18 tries, and now it is safe to use. **Fixing the block worked, and I didn't have to change the rules.**

I only repeated this one job. The other results on this page are from before the fix.

## What to keep in mind

- My rules teach the same habits that the score measures, so I expected the score to go up. What I didn't know was how much, or if it would work on new jobs.
- This was a small test: one AI model (Claude Haiku 5.5), one app and five hidden jobs.
- I led the work and made the decisions. An AI, Claude Code, wrote most of the code, the rules and the checks.
- Eight tries stopped halfway because of problems on my side, so I ran them again.

## What I learned

Start with one page of clear rules. It was the simplest thing I tried, and it helped the most.

When the AI makes the same mistake again and again, look at the blocks too. The problem may be there.

Next, I want to repeat the test with more jobs and a stronger AI.

The code is private for now, but I'm happy to show it to you if you ask.
