# Install: hermes

```bash
hermes plugins install felipefpx/threejs-plugin --enable
```
If the install check rejects the manifest, clone by hand and enable:
```bash
git clone https://github.com/felipefpx/threejs-plugin.git ~/.hermes/plugins/threejs
hermes plugins enable threejs
```
Restart Hermes. Skills register as `threejs:<skill>`. `provides_skills` in `plugin.yaml` is a manual list; the test fails when a synced upstream skill is missing from it.

No hooks, commands or always-on rules ship with this plugin: the skills load on demand.
