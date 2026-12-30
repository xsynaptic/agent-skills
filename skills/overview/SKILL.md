---
name: overview
description: Draw a one-page visual map of this codebase, or refresh the one it has. Add "ledger" to also record the problems found on the way, or to work through them.
disable-model-invocation: true
---

# Overview

A **map** of the whole codebase on one HTML page: the view from above that no single file gives. Its reader is the project's owner, back after months away and short on time: one paragraph should tell them what this is, and the diagrams how it works.

If `.claude/overview.md` exists, read it first: it holds what this repo adds or changes, and it wins over this skill. Without one, the page is `.claude/docs/overview.html`.

## 1. Survey

Read the code until you can explain the project end to end. The code is the source of truth; docs, and an existing page, are claims to check against it.

Weigh each part by its size and how much depends on it. Recent work is the most visible and rarely the most important, so on a refresh survey the whole project again, using the diff since the page's `overview-commit` only to find claims that went stale.

Done when every top-level part of the repo is either on the map or left off on purpose.

## 2. Draw

Start a new page from [`template.html`](template.html). On a refresh, edit the page there is: keep each diagram that still holds, redraw the ones that do not, and cut what no longer earns its place.

The page **zooms in**, so a reader can stop at any depth:

1. An **executive summary**: what this is, who it is for, how it works, in one short paragraph
2. One diagram of the whole system
3. A section per area, most important first, diagram before prose

Length is proportionate to the codebase: a small one may need three diagrams, a large one several per area. Cover the views this codebase has:

- **Product**: what a user can do, and which part serves it
- **Modules**: the parts, and what depends on what
- **Data**: the tables or stores, and how they relate
- **Wiring**: what runs where, and what crosses between them
- **Flows**: the one or two paths that matter most, end to end
- **Shipping**: from a commit to production

Prose says only what the diagram cannot. Name things as the project's glossary does, when it has one. Split a diagram that needs study. Leave out anything a reader would not miss, exact counts included, since they are stale by the next commit.

## 3. Look

Open the page in a headless browser and look at a screenshot of every diagram, checking that each arrow reads as the relationship you meant. Mermaid loads from a CDN, so this needs the network, and it draws the diagrams one after another, so wait until every `.mermaid` holds an `svg`.

Then check every arrow, caption and sentence against the code that proves it; a wrong diagram looks as good as a right one. Look for missing arrows too: a diagram of what imports what shows every import between its boxes, or its caption says which it leaves out.

- A diagram wider than the page shrinks to fit, text included, so stack a long chain in rows until its labels read as easily as the prose
- Labels take `<b>` and `<br>`; write `#` as `#35;`
- Colour a node by its `stroke`, since a hard-coded `fill` is unreadable in one of the two colour schemes

Finish with the page's path, the few things about this codebase most worth knowing, and what you left off the map.

## Ledger

Only when asked for, or when `.claude/ledger.jsonl` exists: follow [`ledger.md`](ledger.md).
