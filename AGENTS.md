# For the agent working on this repository

This is the source of [ciromaciel.click](https://ciromaciel.click), a React site (Vite, Mantine) written to disk as static pages. If you came to **use** what the site offers, not to change it, go to [agent-kit](https://github.com/ciro-maciel/agent-kit): skills, a plugin, two MCP servers and API clients. The guide is at [ciromaciel.click/developers](https://ciromaciel.click/developers).

## Commands

```bash
bun install
bun run dev                          # the site at localhost
bun test tests/                      # the tests
bun scripts/agent-audit.js --live    # reads every page of the live site as an agent does
```

Use Bun, never npm. The full build also compiles the tools, which live in another repository, so run it only in CI.

## Where things are

- `src/data/`: the content. A page is drawn from here; change the text here, not in the component.
- `src/pages/`, `src/components/`: the drawing, with `@ciromaciel/components-kit`.
- `scripts/`: what runs after the build. `agent-pages.js` writes the Markdown twin of each page, `/.well-known/`, `openapi.json` and the llms.txt files; `agent-audit.js` stops the build when a page does not read right.

## Rules

- Text a person reads is in Portuguese, except `/developers`, `/vscode` and `/assistant-navigation`. Code, comments and commits are in English.
- No emoji. No number or claim that is not true and checked.
- A page that moves gets a line in `scripts/redirect-pages.js`.
- Commits: `type(scope): sentence in the imperative`.
