# Install: grok

```bash
grok plugin install felipefpx/threejs-plugin --trust
```
Enable it (off by default): `/plugins` → Plugins → Space on `threejs`, or in `~/.grok/config.toml`:
```toml
[plugins]
enabled = ["threejs"]
```
Start a new session and check with `grok inspect`. The marketplace entry points at `.grok-plugin/threejs/`, whose `skills` is a symlink to `../../skills` (Grok rejects a marketplace source of `./`). The symlink needs `core.symlinks` on Windows.

No hooks, commands or always-on rules ship with this plugin: the skills load on demand.
