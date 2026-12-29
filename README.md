# ogtype

A high-contrast terminal typing trainer inspired by Monkeytype, written in [Blood](https://github.com/anomalyco/blood). It runs entirely in your terminal with a responsive TUI: a focused typing arena, live keyboard visualizer, and compact workout telemetry.

```
  ogtype █                      @ punctuation # numbers │ time words quote zen │ 15 30 60 120

          00:25 / 118 wpm                                                   time 30s
          the quick brown fox jumps over the lazy dog and keeps typing on the line
          while the next words stay dim until your cursor reaches them

                                    ↻  tab · restart
                            Q     W     E     R     T     Y     U     I     O     P
                            A     S     D     F     G     H     J     K     L     ;
                            Z     X     C     V     B     N     M     ,     .     /
                                                     space

  ╭───────────────────────────╮ ╭───────────────────────────╮ ╭───────────────────────────╮ ╭──────────────────────────╮
  │ WPM_RATE             LIVE │ │ PRECISION         OPTIMAL │ │ LATENCY               p95 │ │ CADENCE           STREAK │
  │ 118 wpm                   │ │ ACC 98.4%                 │ │ 43 ms avg                 │ │ 268 keys                 │
  │ ▁▂▃▄▅▆▇█▇▆▅▆▇█▇▇██         │ │ ███████████████░          │ │ ▂▃▅▄▆█▇▅▆▇▅▄▆█▇▆▅▄     │ │ ■■■■■■■■■■■■■■             │
  │                           │ │ CON 92%                   │ │ keystroke interval        │ │ ■■■■■■■■■■■■■■             │
  │                           │ │ ██████████████░░          │ │                           │ │ ■■■■■■■■■■■■■■             │
  │                           │ │ ERR: 1  RAW: 121          │ │                           │ │ ■■■■■■■■■■■■■■             │
  ╰───────────────────────────╯ ╰───────────────────────────╯ ╰───────────────────────────╯ ╰──────────────────────────╯

                                    tab  - restart     esc  - command line
```

## Features

- **Four practice modes:** timed (`15`, `30`, `60`, `120` seconds), words (`15`, `30`, `60`, `120` words), quotes, and endless zen.
- **Languages:** TypeScript, Python, Rust, Go code snippets, English top 200, English 1k, and curated quotes.
- **Seven themes with live preview:** OLED Terminal, Monokai Pro, Tokyo Night, Nord, Dracula, Gruvbox Dark, and Solarized Dark.
- **Command palette:** press `esc` for a searchable, arrow-key-navigable menu for appearance, session, language, theme, and actions.
- **Post-test results:** net WPM, accuracy, raw speed, characters, consistency, duration, telemetry cards, and a per-key most-missed-keys heatmap.
- **Live telemetry:** timer, live WPM, compact keyboard visualizer with next/error/pressed key highlights.
- **Modifiers:** punctuation and numbers, toggled from the header or the command palette.
- **Responsive layout:** adapts to wide, medium, narrow, and short terminals.

## Install

```sh
npm install -g ogtype
ogtype
```

Or run it without a global install:

```sh
npx ogtype
```

Requirements:

- Node.js 18 or newer (only for the npm launcher).
- A modern terminal with UTF-8 and 256/true color support.
- Linux x64, Linux arm64, macOS arm64, or Windows x64.

`ogtype` is an interactive TUI and must be run in a real terminal (TTY).

## Usage

| Key | Action |
| --- | --- |
| Start typing | begins the current test |
| `tab` | restart the test with a fresh target |
| `esc` | open the command line |
| `enter` | run a command; restart when a test is finished |
| `backspace` | remove the previous character |
| `ctrl-c` | quit |

### Command palette

Press `esc` and browse or search with `↑`/`↓` and `enter`:

- **Appearance:** Theme, Live Keyboard View, Caret Style
- **Session:** Test Mode, Language, Punctuation & Numbers
- **Actions:** Restart Test

Language and theme pickers open as submenus. Press `←` to go back, and `esc` to close (theme previews are reverted if canceled). Quick commands such as `time`, `words`, `quote`, `zen`, `punctuation`, `numbers`, `15`, `30`, `60`, `120`, `restart`, and `quit` also still work when typed in the palette.

### Header controls

- `@ punctuation` and `# numbers` toggle modifiers.
- `time`, `words`, `quote`, and `zen` switch modes.
- `15`, `30`, `60`, and `120` set the duration (time mode) or word count (words mode).
- `⚙` opens the command palette.

## Windows Terminal setup

Windows Terminal is the reference terminal for `ogtype`. For the intended design:

- Use **Windows Terminal 1.18+** (included with Windows 11; install it from the Microsoft Store on Windows 10). Legacy `conhost.exe` is not supported.
- Keep a true monospace font that ships box-drawing, block, and braille glyphs. The Windows Terminal default **Cascadia Mono** / **Cascadia Code** works well; use Cascadia Mono to avoid ligature substitutions:
  ```json
  "font": { "face": "Cascadia Mono", "size": 12 }
  ```
- A Nerd Font is not required. If you use one, keep it a mono variant; proportional or icon glyphs can misalign cells.
- Windows Terminal supports 24-bit truecolor. If you launch `ogtype` through a wrapper that hides terminal capabilities, set `COLORTERM=truecolor` before running it.
- Use a maximized or large window: **80×24** is the minimum compact layout, and **120×36+** shows the full results screen with all four telemetry cards and the missed-keys heatmap.
- For exact OLED colors (`#131313` surfaces), keep the terminal background opaque; transparency/acrylic changes the background behind the TUI.

## Development

You need [Blood](https://github.com/anomalyco/blood) `0.0.26` and Clang 16+ (LLVM on Windows) to compile the native app.

```sh
git clone https://github.com/oxamila/ogtype.git
cd ogtype
blood pkg fetch
blood check
blood test
blood lint
blood build ogtype.main -o dist/ogtype
```

Run every check the same way CI does:

```sh
npm run check:blood
npm test
```

### Project layout

| Path | Purpose |
| --- | --- |
| `package.blood`, `package.lock` | Blood package manifest and pinned dependencies |
| `engine.blood` | Typing state machine, modes, target generation, stats, command execution |
| `main.blood` | Responsive TUI drawing, messages, key handling, Blood entry point |
| `texts.blood` | Word list, quotes, punctuation, keyboard rows, commands |
| `engine_tests.blood`, `ui_tests.blood` | Blood unit and headless TUI tests |
| `bin/ogtype.js` | npm launcher that selects the bundled native binary |
| `vendor/` | Native binaries added by the release workflow (not committed) |
| `scripts/` | Commit-message and release-metadata checks |
| `test/` | Node tests for the launcher |

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow and [SECURITY.md](SECURITY.md) for vulnerability reporting.

## License

MIT © oxamila
