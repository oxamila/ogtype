#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const manifest = fs.readFileSync(path.join(root, 'package.blood'), 'utf8');
const match = manifest.match(/version:\s*"([^"]+)"/);
const bloodVersion = match ? match[1] : null;
const expectedBinaries = [
  'ogtype-linux-x64',
  'ogtype-linux-arm64',
  'ogtype-macos-arm64',
  'ogtype-windows-x64.exe',
];

const errors = [];
if (!bloodVersion) {
  errors.push('package.blood is missing a version');
} else if (bloodVersion !== pkg.version) {
  errors.push(`package.blood version ${bloodVersion} does not match package.json ${pkg.version}`);
}

const tag = process.argv[2];
if (tag) {
  if (tag.startsWith('v')) {
    errors.push(`pass the version without a leading "v": ${tag}`);
  }
  if (pkg.version !== tag) {
    errors.push(`git tag v${tag} does not match package.json version ${pkg.version}`);
  }
}

for (const name of expectedBinaries) {
  const file = path.join(root, 'vendor', name);
  if (!fs.existsSync(file) || fs.statSync(file).size === 0) {
    errors.push(`missing or empty vendor/${name}`);
  }
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(`release check failed: ${error}`);
  }
  process.exit(1);
}

console.log(`release check passed: ogtype v${pkg.version} with ${expectedBinaries.length} binaries`);
