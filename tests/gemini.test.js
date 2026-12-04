const test = require('node:test');
const assert = require('node:assert/strict');
const { readJson } = require('./helpers');

test('gemini extension is named threejs and ships no hooks (skills/ is auto-discovered)', () => {
  const m = readJson('gemini-extension.json');
  assert.equal(m.name, 'threejs');
  assert.equal(m.contextFileName, undefined);
});
