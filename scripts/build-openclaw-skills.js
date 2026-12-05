#!/usr/bin/env node
// Generate .openclaw/skills/ from skills/. OpenClaw requires a one-line
// `description` under 160 chars; the canonical ones are longer, so the
// frontmatter is rewritten (first sentence, trimmed) and the body copied verbatim.
// Run: node scripts/build-openclaw-skills.js   (tests/openclaw.test.js fails on drift)
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const HOMEPAGE = 'https://github.com/felipefpx/threejs-plugin';

function shortDescription(desc) {
  const first = desc.split(/\.\s/)[0].replace(/"/g, "'").replace(/\.$/, '') + '.';
  return first.length <= 160 ? first : first.slice(0, 157).replace(/[\s,;:]+\S*$/, '') + '...';
}

function render(name) {
  const src = fs.readFileSync(path.join(ROOT, 'skills', name, 'SKILL.md'), 'utf8').replace(/\r\n/g, '\n');
  const fm = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!fm) throw new Error(`skills/${name}/SKILL.md has no frontmatter`);
  const desc = fm[1].match(/^description:\s*"(.*)"\s*$/m)[1];
  return `---\nname: ${name}\ndescription: "${shortDescription(desc)}"\nhomepage: ${HOMEPAGE}\nlicense: MIT\n---\n` + src.slice(fm[0].length);
}

const names = fs.readdirSync(path.join(ROOT, 'skills'), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);

if (require.main === module) {
  for (const name of names) {
    const out = path.join(ROOT, '.openclaw', 'skills', name, 'SKILL.md');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, render(name));
  }
}

module.exports = { render, names };
