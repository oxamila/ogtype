# Contributing to ogtype

Thanks for helping make `ogtype` better. The project is a small Blood TUI with a Node launcher, so contributions are expected to stay focused and easy to review.

## Ground rules

- Be respectful. Read the [Code of Conduct](CODE_OF_CONDUCT.md).
- Open an issue before a large change, or clearly explain the problem in the pull request.
- Never commit secrets, tokens, personal data, or generated binaries.
- Keep the TUI responsive at wide, medium, narrow, and short terminal sizes.
- Keep the project free of runtime npm dependencies unless there is a strong reason.

## Maintainer merge policy

`main` is protected.

- **Maintainer (`@oxamila`)** has merge and direct push access to `main`.
- **Contributors** work from a fork or a feature branch and open a pull request. Contributors cannot push directly to `main` and cannot merge pull requests.
- Every pull request needs review from a code owner and passing checks before merge.
- Maintainer merges use **squash merge** so the repository history stays linear.

## Local setup

Requirements:

- [Blood](https://github.com/anomalyco/blood) `0.0.26`
- Clang 16+ (on Windows: LLVM plus Visual Studio C++ Build Tools and the Windows SDK)
- Node.js 18+ for launcher tests and release scripts

```sh
git clone https://github.com/oxamila/ogtype.git
cd ogtype
blood pkg fetch
blood check
blood test
blood lint
npm test
```

Build the native app:

```sh
blood build ogtype.main -o dist/ogtype
```

On Windows the output is `dist\ogtype.exe`.

## Making a change

1. Fork the repository and create a branch from `main`.
2. Make a focused change with tests.
3. Run the local checks:
   ```sh
   blood check
   blood test
   blood lint
   npm test
   ```
4. Commit using Conventional Commits (see below).
5. Push your branch and open a pull request against `main`.
6. Wait for review and CI. The maintainer merges.

## Code style

### Blood

- Follow the Blood idioms: `let` is mutable by default, parameters borrow unless marked `mut` or `move`, and there are no trailing semicolons.
- Keep drawing repeatable. `draw` may run more than once per frame while focus and hover settle.
- Sanitize untrusted text before rendering it in the terminal; use `text` for internal strings.
- Prefer pure helpers in `engine.blood` and keep state transitions covered by `engine_tests.blood`.
- Keep layout breakpoints tested in `ui_tests.blood` (wide, 80x24, narrow, tiny terminals).
- Run `blood lint` and keep it at zero findings.

### JavaScript

- Keep `bin/ogtype.js` compatible with Node.js 18+ and CommonJS.
- Keep the launcher dependency-free and do not log or store user input.
- Add launcher tests under `test/` using `node:test`.

### TUI design

- Palette: near-black surfaces (`#131313`, `#0e0e0e`, `#1b1b1b`), mint primary (`#4edea3`), cyan secondary (`#7bd0ff`), pink tertiary (`#ffb2b7`), and red error surface (`#93000a`).
- Preserve the high-contrast terminal look: monospace-friendly, compact telemetry cards, clear focus and error states.
- Do not rely on a fixed terminal size; hide or compact sections when rows or columns are limited.

## Commit messages

All commits and pull request titles must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```text
<type>[optional scope]: <description>
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Examples:

```text
feat(ui): add zen mode endless target generation
fix(engine): keep backspace from counting as a new keystroke
docs: clarify Windows toolchain setup
ci: verify npm package contents before publishing
```

CI checks commit messages on pull requests. Use `npm run check:commits -- --message "feat: your message"` to check locally.

## Tests and checks

| Command | What it covers |
| --- | --- |
| `blood check` | Types and effects for the Blood package |
| `blood test` | Engine tests and headless TUI tests |
| `blood lint` | Style, visibility, and safety findings |
| `npm test` | Node launcher tests |
| `npm run check:release -- X.Y.Z` | Release metadata and bundled binaries (run by the release workflow) |

## Reporting bugs and security issues

- Bugs and feature ideas: open a GitHub issue.
- Security vulnerabilities: follow [SECURITY.md](SECURITY.md), not a public issue.

## Release process (maintainers)

Releases are automatic through GitHub Actions.

1. Update the version in `package.json` and `package.blood` together.
2. Move the changelog entries into a dated section in `CHANGELOG.md`.
3. Commit with a conventional message, for example `chore(release): v0.2.0`.
4. Tag and push the new version, for example `v0.2.0`:
   ```sh
   git tag v0.2.0
   git push origin v0.2.0
   ```
5. The `Release` workflow builds native binaries for Linux x64, Linux arm64, macOS arm64, and Windows x64, verifies them, checks the tag matches the package version, and publishes `ogtype` to npm with provenance.

Publishing requires the repository secret `NPM_TOKEN`. Use a classic npm **Automation** token, or a granular token with publish access to `ogtype` and **Bypass 2FA** enabled; a normal token is rejected by npm with `E403` when publishing from CI. Store it only in GitHub Actions secrets; never put it in a file or commit it. If npm trusted publishing is configured for the package instead, the workflow's `id-token: write` permission supports that route as well.
