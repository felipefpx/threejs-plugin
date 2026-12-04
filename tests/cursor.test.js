const test = require('node:test');
const assert = require('node:assert/strict');
const { readText, skillNames } = require('./helpers');

test('.cursor/rules/threejs.mdc indexes every skill', () => {
  const text = readText('.cursor/rules/threejs.mdc');
  for (const name of skillNames()) assert.ok(text.includes(`skills/${name}/SKILL.md`), `missing ${name}`);
});
