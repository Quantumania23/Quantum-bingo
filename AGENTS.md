# Bingo Mixer

React 19 + TypeScript + Vite + Tailwind v4 social bingo game.

## Development Checklist

Before committing changes, verify:
- [ ] `npm run lint` — passes with no errors
- [ ] `npm run build` — TypeScript compiles cleanly
- [ ] `npm test` — all 41 tests pass

## Architecture

| Layer | Path | Purpose |
|-------|------|---------|
| Types | `src/types/` | `BingoSquareData`, `BingoLine`, `GameState` |
| Logic | `src/utils/bingoLogic.ts` | Pure functions: board gen, toggle, win detect |
| State | `src/hooks/useBingoGame.ts` | State machine + localStorage |
| UI | `src/components/` | Presentational React (props-driven) |
| Data | `src/data/questions.ts` | 24 icebreaker prompts |

Game flow: `App.tsx` → `StartScreen` or `GameScreen` + `BingoModal` based on `GameState`.

## Conventions

- **Tailwind v4** — CSS-first via `@theme` in `src/index.css` (no config file). See [.github/instructions/tailwind-4.instructions.md](.github/instructions/tailwind-4.instructions.md)
- **Named exports** — `export function Component` (except `App`)
- **Immutable updates** — return new objects, never mutate
- **Collocated tests** — `*.test.ts` next to source
- **Strict TypeScript** — `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`
- **Direct imports** — no barrel exports

## Agents

- [quiz-master](.github/agents/quiz-master.agent.md) — Generate themed questions
- [pixel-jam](.github/agents/pixel-jam.agent.md) — Iterative UI design
- [tdd](.github/agents/tdd.agent.md) — TDD red/green/refactor
- [ui-review](.github/agents/ui-review.agent.md) — Playwright UI audit

## Workshop

Lab guide in [workshop/](workshop/) — **do not modify** unless asked.
