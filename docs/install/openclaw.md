# Install: openclaw

```bash
clawhub install threejs-fundamentals
```
Repeat per skill, or copy `.openclaw/skills/*` into `~/.openclaw/skills/`. `.openclaw/skills/` is generated from `skills/` (OpenClaw needs a one-line description under 160 chars): run `node scripts/build-openclaw-skills.js` after syncing upstream. The test fails on drift. Publishing to ClawHub is a manual step.

No hooks, commands or always-on rules ship with this plugin: the skills load on demand.
