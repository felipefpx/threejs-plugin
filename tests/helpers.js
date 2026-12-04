const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const skillsDir = path.join(root, 'skills');

const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'));
const readText = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const skillNames = () =>
  fs.readdirSync(skillsDir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
const frontmatterName = (skill) =>
  readText(`skills/${skill}/SKILL.md`).match(/^name:\s*(.+)$/m)?.[1].trim();

module.exports = { root, skillsDir, readJson, readText, skillNames, frontmatterName };
