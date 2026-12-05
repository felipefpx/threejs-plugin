const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { root, readJson } = require('./helpers');

test('grok marketplace names a subdirectory whose skills link to the shared folder', () => {
  const entry = readJson('.grok-plugin/marketplace.json').plugins[0];
  const pluginRoot = path.resolve(root, entry.source);
  assert.notEqual(pluginRoot, root, 'Grok rejects a marketplace source of ./');
  const manifest = JSON.parse(fs.readFileSync(path.join(pluginRoot, 'plugin.json'), 'utf8'));
  assert.equal(manifest.name, entry.name);
  assert.equal(fs.realpathSync(path.resolve(pluginRoot, manifest.skills)), fs.realpathSync(path.join(root, 'skills')));
});

test('root plugin.json supports direct install', () => {
  assert.equal(readJson('plugin.json').name, 'threejs');
});
