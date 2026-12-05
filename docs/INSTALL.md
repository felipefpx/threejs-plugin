# Installing threejs-plugin

The plugin is named `threejs` and ships the same `skills/` folder to every harness. Pick yours below; each row links to the full notes. Skills load on demand, nothing is always-on.

## Plugin harnesses

| Harness | Install |
|---|---|
| [Claude Code](install/claude-code.md) (CodeBuddy) | `/plugin marketplace add felipefpx/threejs-plugin` then `/plugin install threejs@threejs` |
| [Codex](install/codex.md) | `codex plugin marketplace add felipefpx/threejs-plugin` then `codex plugin add threejs@threejs` |
| [Copilot CLI](install/copilot-cli.md) | `copilot plugin marketplace add felipefpx/threejs-plugin` then `copilot plugin install threejs@threejs` |
| [Gemini CLI](install/gemini.md) (Qwen Code) | `gemini extensions install https://github.com/felipefpx/threejs-plugin` |
| [Pi](install/pi.md) (Oh My Pi) | `pi install git:github.com/felipefpx/threejs-plugin` |
| [OpenCode](install/opencode.md) (Kilo Code) | add `.opencode/plugins` of a checkout to `opencode.json` |
| [Kimi Code](install/kimi.md) | `/plugins install https://github.com/felipefpx/threejs-plugin` |
| [Qoder](install/qoder.md) | `qodercli plugins install felipefpx/threejs-plugin` |
| [Antigravity CLI](install/antigravity.md) | `agy plugin install https://github.com/felipefpx/threejs-plugin` |
| [Hermes](install/hermes.md) | `hermes plugins install felipefpx/threejs-plugin --enable` |
| [Devin CLI](install/devin.md) | `devin plugins install felipefpx/threejs-plugin` |
| [Grok Build](install/grok.md) | `grok plugin install felipefpx/threejs-plugin --trust`, then enable it |
| [Goose](install/goose.md) | `goose plugin install https://github.com/felipefpx/threejs-plugin.git` |
| [OpenClaw](install/openclaw.md) | `clawhub install threejs-fundamentals` per skill, or copy `.openclaw/skills/*` |

## Rules-only harnesses

These have no plugin system for skills, so a rule file indexes the skills and links to each `SKILL.md`. It is loaded only when a task matches.

| Harness | Copy this file |
|---|---|
| [Cursor](install/cursor.md) | `.cursor/rules/threejs.mdc` to `.cursor/rules/` |
| [Windsurf](install/windsurf.md) | `.windsurf/rules/threejs.md` to `.windsurf/rules/` |
| [Cline](install/cline.md) | `.clinerules/threejs.md` to `.clinerules/` (or try `cline skill add felipefpx/threejs-plugin`) |
| [Kiro](install/kiro.md) | `.kiro/steering/threejs.md` to `.kiro/steering/` |
| [Copilot Chat](install/copilot-chat.md) | `.github/instructions/threejs.instructions.md` to your repo |

## Any other harness

Use the [skills](https://skills.sh) CLI (see the README) or point the harness at the `skills/` folder.

## Status

Only the Claude Code manifest was validated (`claude plugin validate .`). The other adapters have manifest and schema tests but were not install-tested end to end; report breakage as an issue.
