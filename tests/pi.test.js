const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { root, readJson } = require('./helpers');

test('package.json exposes the shared skills folder to pi', () => {
  const pkg = readJson('package.json');
  assert.deepEqual(pkg.pi.skills, ['./skills']);
  assert.ok(pkg.keywords.includes('pi-package'));
  assert.equal(path.resolve(root, pkg.pi.skills[0]), path.join(root, 'skills'));
});
