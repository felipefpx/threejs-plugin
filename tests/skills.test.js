const test = require('node:test');
const assert = require('node:assert/strict');
const { skillNames, frontmatterName } = require('./helpers');

test('every skill folder has a SKILL.md named after the folder', () => {
  const names = skillNames();
  assert.ok(names.length > 0);
  for (const name of names) assert.equal(frontmatterName(name), name);
});
