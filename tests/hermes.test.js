const test = require('node:test');
const assert = require('node:assert/strict');
const { readText, skillNames } = require('./helpers');

test('plugin.yaml provides every skill', () => {
  const provided = [...readText('plugin.yaml').matchAll(/^  - (.+)$/gm)].map((m) => m[1].trim()).sort();
  assert.deepEqual(provided, skillNames());
});
