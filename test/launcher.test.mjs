import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { TARGETS, resolveBinary, targetName } = require('../bin/ogtype.js');
const pkg = require('../package.json');

test('target names and binaries cover supported platforms', () => {
  assert.equal(targetName('linux', 'x64'), 'linux-x64');
  assert.equal(targetName('darwin', 'arm64'), 'darwin-arm64');
  assert.equal(targetName('win32', 'x64'), 'win32-x64');
  assert.deepEqual(Object.keys(TARGETS).sort(), [
    'darwin-arm64',
    'linux-arm64',
    'linux-x64',
    'win32-x64',
  ]);
});

test('resolveBinary maps platforms into vendor', () => {
  const rootDir = path.resolve('/tmp/ogtype-test');
  assert.equal(
    resolveBinary({ platform: 'linux', arch: 'x64', rootDir }),
    path.join(rootDir, 'vendor', 'ogtype-linux-x64')
  );
  assert.equal(
    resolveBinary({ platform: 'darwin', arch: 'arm64', rootDir }),
    path.join(rootDir, 'vendor', 'ogtype-macos-arm64')
  );
  assert.equal(
    resolveBinary({ platform: 'win32', arch: 'x64', rootDir }),
    path.join(rootDir, 'vendor', 'ogtype-windows-x64.exe')
  );
  assert.equal(resolveBinary({ platform: 'freebsd', arch: 'x64', rootDir }), null);
});

test('OGTYPE_BIN overrides the bundled binary path', () => {
  const resolved = resolveBinary({ env: { OGTYPE_BIN: './custom/ogtype' }, rootDir: '/tmp/unused' });
  assert.equal(resolved, path.resolve('./custom/ogtype'));
});

test('package metadata points at the launcher', () => {
  assert.equal(pkg.name, 'ogtype');
  assert.equal(pkg.bin.ogtype, 'bin/ogtype.js');
  assert.ok(pkg.files.includes('vendor/'));
});
