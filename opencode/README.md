# OpenCode V2

On macOS, `./install` installs `anomalyco/tap/opencode-v2` via Homebrew, builds the
config and installs skills. Launch with `opencode`. If switching from the
conflicting `opencode` formula, unlink it first with `brew unlink opencode`.

## Omarchy (OpenCode only)

Skip the macOS `./install`. From the repo root:

```sh
sudo pacman -S --needed zsh jq nodejs npm
yay -S --needed opencode-beta
opencode --version
scripts/build_opencode_config
scripts/install_skills
```

The build replaces `opencode.json` and `AGENTS.md`. Back up existing settings
and move private values into `local/` before building.

## Configuration

Edit `shared/opencode.base.json` for defaults. Keep private settings in
`local/opencode.local.json` (gitignored). Local objects merge recursively;
arrays, including `permissions`, replace the shared array.

```sh
# From repo root, only if you need private settings:
cp -n opencode/local/opencode.local.json.example opencode/local/opencode.local.json
$EDITOR opencode/local/opencode.local.json
scripts/build_opencode_config
```

The build writes `opencode.json`, combines shared and optional local `AGENTS.md`,
and installs the macOS completion sound under `~/.config/opencode/plugins/`.
Keep terminal preferences in `~/.config/opencode/cli.json`.

Edit `shared/skills.txt` or `local/skills.txt`, then run `scripts/install_skills`.
