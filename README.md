# Agent skills

Skills I use with [Claude Code](https://claude.com/claude-code). Each one is a folder under `skills/`, and you can install them separately.

## Checking work

- [`chrome-devtools`](skills/chrome-devtools/SKILL.md) gives the agent its own Chrome, for when it needs to see a page the way a browser renders it. It can check front-end work (rendering, interactions, screenshots, console errors) or read a site that comes back empty from a plain fetch. Ask for it and you also get a visible browser, a Lighthouse audit, a performance trace or a heap snapshot. Every session has a separate browser, so parallel sessions don't collide. Needs Chrome and the `chrome-devtools` CLI (`npm i -g chrome-devtools-mcp`).
- [`critique`](skills/critique/SKILL.md) gets you a quick second opinion on your pending changes. Two reviewers who never saw the session read the diff: one hunts for bugs, the other questions the design. The agent then weighs what they found and acts on it. Bigger review setups spawn many more agents and take much longer; this aims for most of the value at a fraction of the cost. Needs a git repository.
- [`formal-verification`](skills/formal-verification/SKILL.md) takes one rule in your code and checks it with the cheapest tool that could show it breaking: a property test on the real code, a TLA+ model when steps can interleave, or a Lean proof when every input matters. Rules worth keeping stay in the repo, along with a test that fails if the code and the model drift apart. Needs Docker for TLA+ and Lean.
- [`guardrails`](skills/guardrails/SKILL.md) puts type, lint, format, dead-code, dependency and complexity checks behind a single `check` command, because agents follow a failing check more reliably than a style guide. It has full setups for TypeScript (needs Node and pnpm) and Rust (needs rustup, cargo-deny and cargo-shear).

## Research and analysis

- [`overview`](skills/overview/SKILL.md) draws a map of your codebase on a single page, handy when you're coming back to a project after a few months away. It opens with a short summary and a diagram of the whole system, then goes through the parts one by one. Run it again to bring the page up to date. If you ask, it also keeps a list of the problems it finds along the way, for an agent to fix later. It only runs when you type `/overview`. Needs a headless browser to check its work, and a network connection to show the diagrams.
- [`wikipedia-research`](skills/wikipedia-research/SKILL.md) reads Wikipedia through its own APIs, in any language edition. The agent starts from the summary and section list, and gets the article's actual text instead of a fetch tool's summary of it. Needs `curl` and `python3`.

## Running services

- [`umami`](skills/umami/SKILL.md) helps you host Umami analytics yourself: upgrades and migrations that fail quietly, adding the tracker to sites with client-side routing, running it behind a reverse proxy, and querying the data over MCP to find bots. Assumes Docker Compose; agent access needs Umami 3.4.0 or later.

## Install

With the [`skills`](https://github.com/vercel-labs/skills) CLI:

```sh
npx skills add xsynaptic/agent-skills
npx skills add xsynaptic/agent-skills --skill critique
```

Or clone the repo and copy or symlink a skill into `~/.claude/skills/`:

```sh
git clone https://github.com/xsynaptic/agent-skills.git
cp -R agent-skills/skills/critique ~/.claude/skills/
ln -s "$PWD/agent-skills/skills/critique" ~/.claude/skills/critique
```

## Development

`pnpm install` sets up git hooks that lint and format staged files when you commit. `pnpm check` runs all the checks (format, types, lint), and `pnpm fix` fixes what it can.

## Licence

[MIT](LICENSE)
