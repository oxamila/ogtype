# Changelog

All notable changes to this project are documented here. Commit messages follow
[Conventional Commits](https://www.conventionalcommits.org/), and releases are
tagged as `vX.Y.Z` and published automatically by the release workflow.

## [Unreleased]

## [0.2.1] - 2026-12-29

### Changed

- WPM card uses a two-row braille sparkline with emerald/cyan gradient coloring.
- Latency card uses a three-row vertical bar chart colored by keystroke latency (green, cyan, pink).
- Results screen uses a wider layout matching the post-test design, with centered missed-keys keyboard rows.
- Added Windows Terminal font, truecolor, and sizing guidance to the README.

## [0.2.0] - 2026-12-29

### Added

- Redesigned live typing screen with a compact keyboard reference and a cleaner centered layout.
- ESC command palette with searchable categories, arrow-key navigation, and submenus for Theme and Language.
- Language picker with TypeScript, Python, Rust, Go, English, English 1k, and curated quotes.
- Theme picker with live preview: OLED Terminal, Monokai Pro, Tokyo Night, Nord, Dracula, Gruvbox Dark, and Solarized Dark.
- Post-test results screen with net WPM, accuracy, raw speed, characters, consistency, duration, final telemetry cards, most-missed-keys heatmap, and restart/next actions.
- Command palette options for live keyboard visibility, caret style, test mode, language, punctuation/numbers, theme, and restart.

### Changed

- Custom palette is now theme-aware across every screen and overlay.
- Most-missed keys are tracked per key and rendered as an error-intensity keyboard after each test.

## [0.1.1] - 2026-12-29

### Changed

- Centered the TUI within a readable maximum width so ultrawide terminals match the intended card proportions.
- Added bordered keycap-style keyboard rows on tall terminals while keeping the compact keyboard on short ones.
- Refined telemetry cards with spaced latency bars, a gapped cadence heatmap, card icons, and balanced vertical spacing.
- Grouped the inline mode bar in a surface pill and aligned header and footer content with the arena.

## [0.1.0] - 2026-12-29

### Added

- Initial `ogtype` terminal typing trainer written in Blood.
- Time, words, quote, and zen practice modes with punctuation and numbers modifiers.
- Responsive high-contrast TUI with typing arena, live keyboard visualizer, and
  WPM, precision, latency, and cadence telemetry.
- Command line (`esc`) with restart, mode, duration, modifier, status, and quit commands.
- npm launcher for Linux x64/arm64, macOS arm64, and Windows x64.
- CI, conventional commit checks, release workflow, and repository security policies.
