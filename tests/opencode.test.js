const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { root, skillsDir } = require('./helpers');

test('opencode plugin registers the shared skills folder once', async () => {
  const mod = await import(path.join(root, '.opencode/plugins/index.js'));
  const hooks = await mod.default.server();
  const config = {};
  await hooks.config(config);
  await hooks.config(config);
  assert.deepEqual(config.skills.paths, [skillsDir]);
});
