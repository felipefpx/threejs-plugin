const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { root, readJson } = require('./helpers');

test('.claude-plugin/plugin.json is named threejs and points at the shared skills folder', () => {
  const manifest = readJson('.claude-plugin/plugin.json');
  assert.equal(manifest.name, 'threejs');
  assert.equal(path.resolve(root, manifest.skills), path.join(root, 'skills'));
});

test('claude marketplace lists the plugin at the repo root', () => {
  const m = readJson('.claude-plugin/marketplace.json');
  assert.equal(m.plugins[0].name, 'threejs');
  assert.equal(m.plugins[0].source, './');
});
