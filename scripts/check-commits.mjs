#!/usr/bin/env node
import { execFileSync } from 'node:child_process';

const TYPES = 'feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert';
const SUBJECT = new RegExp(`^(${TYPES})(\\([a-zA-Z0-9._/-]+\\))?!?: .+$`);

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--range') {
      out.range = argv[++i];
    } else if (arg === '--message') {
      out.message = argv[++i];
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return out;
}

function subjectsFromRange(range) {
  const output = execFileSync('git', ['log', '--format=%s', range], { encoding: 'utf8' });
  return output
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0 && !line.startsWith('Merge '));
}

function check(subjects) {
  const failures = [];
  for (const subject of subjects) {
    if (!SUBJECT.test(subject)) {
      failures.push(subject);
    }
  }
  if (failures.length > 0) {
    console.error('Commit messages must follow Conventional Commits:');
    console.error('  <type>[optional scope]: <description>');
    console.error(`  types: ${TYPES.replaceAll('|', ', ')}`);
    console.error('');
    for (const subject of failures) {
      console.error(`  invalid: ${subject}`);
    }
    process.exit(1);
  }
  console.log(`commit check passed (${subjects.length} checked)`);
}

const args = parseArgs(process.argv.slice(2));
const subjects = [];
if (args.range) {
  subjects.push(...subjectsFromRange(args.range));
}
if (args.message) {
  subjects.push(args.message.trim());
}
if (subjects.length === 0) {
  console.log('commit check passed (nothing to check)');
} else {
  check(subjects);
}
