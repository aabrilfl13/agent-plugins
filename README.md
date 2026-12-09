# agent-plugins

Private marketplace of plugins shared by all projects.
It works in **Claude Code** and in **OpenAI Codex** with the same files.

## Layout

```
.claude-plugin/marketplace.json    # plugin list for Claude Code
.agents/plugins/marketplace.json   # plugin list for Codex
plugins/<plugin>/
  .claude-plugin/plugin.json       # plugin manifest for Claude Code
  .codex-plugin/plugin.json        # plugin manifest for Codex
  skills/<skill>/SKILL.md          # skills (both read them)
  hooks/hooks.json                 # hooks (optional, same format in both)
```

Plugins:

- `project-management`: project management in Notion or in GitHub (issues, sub-issues,
  milestones and a GitHub Project). The project's `.plan-writer.md` picks one with its
  `Tracker` line (Notion by default).
  - `project-structure`: the structure every project shares (Project > Milestone > Epic >
    Task > Sub-task, plus Sprints and PRs): databases, properties, options and what each new
    page gets. It also creates a new project with that structure ("create a new project
    called X").
  - `plan-writer`: writes plans (milestones, epics, tasks and their steps) in that
    structure.
  - `task-workflow`: moves tasks as the work goes (In Progress when it starts, In Review
    when the PR opens, In Test when it is merged; Done only if you say yes) and creates each
    PR's row with a git icon in its colour (green open, purple merged, red closed without
    merging). A hook reminds the agent when it creates a branch or opens, merges or closes
    a PR.
  - In GitHub, changing a GitHub Project's fields needs `gh` with the `project` scope
    (`gh auth refresh -s project`). Claude Code cloud sessions cannot reach Projects: there
    the skills write the issues and tell you which status to set.
  - What belongs to one project (tracker, task prefix, database ids, repos, language) goes in
    `.plan-writer.md` at the root of its repo. If it is missing, the skill drafts it with you.
- `caveman`: caveman mode (short replies, no filler) on at session start, in subagents and
  as a reminder on every message; plus the skills `caveman`, `ultracave`, `megacave`,
  `caveman-commit` and `caveman-review`. Trimmed from
  [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) (Apache-2.0): no stats,
  cloud or statusline.
- `ponytail`: ponytail mode (the smallest change that solves the whole task) on at session
  start, in subagents and as a reminder on every message; plus the skills `ponytail`,
  `ponytail-review`, `ponytail-audit` and `ponytail-debt`. Trimmed from
  [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) (MIT): no benchmark,
  statusline, dashboard or code map.

## Install

**Claude Code** (on your computer):

```
/plugin marketplace add aabrilfl13/agent-plugins
/plugin install project-management@agent-plugins
```

**Claude Code in the cloud / on mobile**: every session starts clean. Add this to the
project repo's `.claude/settings.json` and it installs itself:

```json
{
  "extraKnownMarketplaces": {
    "agent-plugins": { "source": { "source": "github", "repo": "aabrilfl13/agent-plugins" } }
  },
  "enabledPlugins": { "project-management@agent-plugins": true }
}
```

**Codex**:

```bash
codex plugin marketplace add aabrilfl13/agent-plugins
codex plugin add project-management@agent-plugins
```

If the plugin has hooks, open `/hooks` in Codex and mark them as trusted.

The repo is private, so the computer needs GitHub access (`gh auth login` or an SSH key).

## Update

- Claude Code: `/plugin marketplace update agent-plugins`
- Codex: `codex plugin marketplace upgrade agent-plugins`

## Add something

- **New skill**: `plugins/<plugin>/skills/<name>/SKILL.md`:

  ```markdown
  ---
  name: name
  description: What it does and when to use it (the agent decides from this line).
  ---

  Instructions...
  ```

- **Hook**: `plugins/<plugin>/hooks/hooks.json`. For Codex, also declare
  `"hooks": "./hooks/hooks.json"` in `.codex-plugin/plugin.json`.
- **New plugin**: copy `plugins/project-management`, rename it and add it to both
  `marketplace.json` files.
- Bump `version` in both `plugin.json` files on every change, so installs pick up the
  update.

Check before pushing: `claude plugin validate .`

## caveman and ponytail updates

`.github/workflows/sync-upstream.yml` copies, every month (on the 1st), the skills and
licences we use from `JuliusBrussee/caveman` and `DietrichGebert/ponytail` and, if they
changed, opens a PR. Review it before merging. It can be run by hand in GitHub → Actions →
"Sync upstream skills" → Run workflow. The hooks are ours and are not touched.
