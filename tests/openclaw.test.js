const test = require('node:test');
const assert = require('node:assert/strict');
const { render, names } = require('../scripts/build-openclaw-skills');
const { readText } = require('./helpers');

test('committed .openclaw skills match the generator (run node scripts/build-openclaw-skills.js)', () => {
  for (const name of names) assert.equal(readText(`.openclaw/skills/${name}/SKILL.md`), render(name), name);
});

test('descriptions are one line under 160 chars', () => {
  for (const name of names) {
    const desc = readText(`.openclaw/skills/${name}/SKILL.md`).match(/^description: "(.*)"$/m)[1];
    assert.ok(desc.length <= 160, `${name}: ${desc.length}`);
  }
});
