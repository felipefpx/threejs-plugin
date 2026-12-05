const test = require('node:test');
const assert = require('node:assert/strict');
const { readText, skillNames } = require('./helpers');

test('.clinerules/threejs.md indexes every skill', () => {
  const text = readText('.clinerules/threejs.md');
  for (const name of skillNames()) assert.ok(text.includes(`skills/${name}/SKILL.md`), `missing ${name}`);
});
