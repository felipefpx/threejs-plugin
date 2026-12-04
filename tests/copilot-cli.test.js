const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { root, readJson } = require('./helpers');

test('.github/plugin/plugin.json is named threejs and points at the shared skills folder', () => {
  const manifest = readJson('.github/plugin/plugin.json');
  assert.equal(manifest.name, 'threejs');
  assert.equal(path.resolve(root, manifest.skills), path.join(root, 'skills'));
});
