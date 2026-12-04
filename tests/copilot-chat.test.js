const test = require('node:test');
const assert = require('node:assert/strict');
const { readText, skillNames } = require('./helpers');

test('.github/instructions/threejs.instructions.md indexes every skill', () => {
  const text = readText('.github/instructions/threejs.instructions.md');
  for (const name of skillNames()) assert.ok(text.includes(`skills/${name}/SKILL.md`), `missing ${name}`);
});
