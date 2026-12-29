#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const pkg = require('../package.json');

const TARGETS = {
  'win32-x64': 'ogtype-windows-x64.exe',
  'linux-x64': 'ogtype-linux-x64',
  'linux-arm64': 'ogtype-linux-arm64',
  'darwin-arm64': 'ogtype-macos-arm64',
};

function targetName(platform = process.platform, arch = process.arch) {
  return `${platform}-${arch}`;
}

function resolveBinary(options = {}) {
  if (options.env && options.env.OGTYPE_BIN) {
    return path.resolve(options.env.OGTYPE_BIN);
  }
  const root = options.rootDir || path.resolve(__dirname, '..');
  const file = TARGETS[targetName(options.platform, options.arch)];
  return file ? path.join(root, 'vendor', file) : null;
}

function printHelp() {
  console.log(`ogtype v${pkg.version} - high-contrast terminal typing trainer

Usage:
  ogtype                  start the interactive TUI
  ogtype --version        print the version
  ogtype --help           show this help

Keybindings:
  tab                     restart the current test
  esc                     open the command line
  enter                   run a command / restart after finishing
  backspace               delete the previous character
  ctrl-c                  quit

Command line:
  time | words | quote | zen
  punctuation | numbers
  15 | 30 | 60 | 120
  restart | status | clear | help | quit

Modes:
  time      type for 15, 30, 60 or 120 seconds
  words     type the chosen number of words (15, 30, 60 or 120)
  quote     type a classic quote
  zen       endless practice until you restart or quit

Environment:
  OGTYPE_BIN              override the binary path (for development)`);
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--version') || args.includes('-v')) {
    console.log(pkg.version);
    return;
  }
  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    return;
  }

  const bin = resolveBinary({ env: process.env });
  if (!bin || !fs.existsSync(bin)) {
    const target = targetName();
    console.error(`ogtype: no bundled binary for ${target}.`);
    console.error(`Supported targets: ${Object.keys(TARGETS).join(', ')}.`);
    console.error('Install from npm for a supported platform, or build from source with Blood.');
    process.exit(1);
  }

  if (process.platform !== 'win32') {
    try {
      fs.accessSync(bin, fs.constants.X_OK);
    } catch {
      try {
        fs.chmodSync(bin, 0o755);
      } catch {
        // The spawn below reports a helpful error if the binary is still not executable.
      }
    }
  }

  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    console.error('ogtype is an interactive terminal app. Run it in a terminal (TTY).');
    process.exit(1);
  }

  const result = spawnSync(bin, args, { stdio: 'inherit', env: process.env });
  if (result.error) {
    console.error(`ogtype: failed to start ${bin}: ${result.error.message}`);
    process.exit(1);
  }
  if (result.signal) {
    process.kill(process.pid, result.signal);
  }
  process.exit(result.status === null ? 1 : result.status);
}

if (require.main === module) {
  main();
}

module.exports = { TARGETS, resolveBinary, targetName };
