const test = require('node:test');
const assert = require('node:assert/strict');
const { readJson } = require('./helpers');

test('devin manifest is named threejs (skills/ is discovered by convention)', () => {
  assert.equal(readJson('.devin-plugin/plugin.json').name, 'threejs');
});
