# AGENTS.md

Instructions for AI coding agents working in this repository.

## Project

`ogtype` is a terminal typing trainer (Monkeytype-inspired TUI) written in **Blood** `0.0.26` and packaged for npm. The native app lives in `*.blood`; `bin/ogtype.js` is the Node launcher.

## Before changing code

- Run `blood guide` / `blood guide list` and read the Blood skill if needed. The relevant guides are `blood guide ui`, `blood guide testing`, `blood guide style`, and `blood guide packages`.
- Run `blood pkg fetch` once so the pinned dependencies are available locally.
- Check existing helpers before writing new ones: `blood pkg search <kw>`, `blood map --sig 'std.*<kw>*'`.

## Workflow

Inner loop:

```sh
blood test
```

Finish gate (required before a commit/PR):

```sh
blood check
blood lint
blood test
npm test
```

Build a local binary when touching the entry point or packaging:

```sh
blood build ogtype.main -o dist/ogtype
```

## Architecture

- `engine.blood` — pure typing state machine: modes, languages, themes, typing, backspace, stats, per-key error tracking, command palette and submenu state.
- `main.blood` — theme palettes and responsive TUI: live typing arena, compact keyboard, command/language/theme overlays, post-test results and missed-key heatmap.
- `texts.blood` — word list, quotes, code snippets, punctuation, command names, keyboard rows.
- `engine_tests.blood`, `ui_tests.blood` — Blood tests using `tui.TestApp` for headless rendering.
- `bin/ogtype.js` — CLI launcher. Supports `--help`, `--version`, `OGTYPE_BIN`, and maps platform/arch to `vendor/`.
- `scripts/check-commits.mjs` — validates Conventional Commits.
- `scripts/check-release.mjs` — validates version sync and bundled binaries.

## Rules

- Keep the UI responsive: verify wide, 80x24, narrow (<68 cols), and short (<18 rows) layouts in `ui_tests.blood`.
- `draw` must be repeatable; it can be called multiple times per frame. Do not mutate state in `draw` except through the explicit `advance` call in `main`.
- Use the project palette in `main.blood`; do not add ad-hoc colors.
- Keep `blood lint` at zero findings. Avoid `to_u64()` on values already `u64`; use `& 127u8` before `push_byte` when proving ASCII.
- Keep `package.json` and `package.blood` versions in sync.
- Do not commit binaries, `vendor/*` (except `.gitkeep`), `dist/`, `node_modules/`, or secrets.
- Never add npm runtime dependencies without a clear need.
- Never touch `main` directly unless you are the maintainer; contributors use branches/forks and pull requests.
- Commit messages and PR titles must follow `<type>[optional scope]: <description>`, for example `feat(ui): add zen mode`.
- Do not publish to npm manually from a local machine; push a `vX.Y.Z` tag and let the release workflow publish with provenance.

## Security

- Do not print, log, or commit tokens or environment secrets.
- Treat terminal input and external strings carefully; use `v.text_untrusted` for untrusted text when adding features that render external data.
- Follow `SECURITY.md` for vulnerability reports.
