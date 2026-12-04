# Install: opencode

Add the plugin directory of a checkout to a project's `opencode.json` (the entry must name a directory, not a file):
```json
{ "plugins": ["/absolute/path/to/threejs-plugin/.opencode/plugins"] }
```
OpenCode 1 uses the older key and file path: `{ "plugin": ["/absolute/path/to/threejs-plugin/.opencode/plugins/threejs.mjs"] }`.

Kilo Code runs the same plugin through `kilo.jsonc`: `{ "plugin": ["/absolute/path/to/threejs-plugin/.opencode/plugins/threejs.mjs"] }`.

npm publishing (`opencode plugin add <package>`) is not set up yet.

No hooks, commands or always-on rules ship with this plugin: the skills load on demand.
