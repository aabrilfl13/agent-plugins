# Project config template (`.plan-writer.md`)

Copy what is below the line to `.plan-writer.md` at the root of the project's repo and fill it
in from Notion (`notion-fetch` on each data source). Drop a row or section the project does not have.
One file can describe more than one project when one repo serves several.

---

# plan-writer config: <project name>

- **Task id prefix:** `<PREFIX>` (`<PREFIX>-NN`)
- **Project page:** <Notion URL>
- **Levels used:** <Milestone > Epic > Task | Task only>
- **Plans are written in:** <English | Spanish>
- **Docs of what is built:** <path in the repo, e.g. `docs/reference/`, or "none">
- **Branch name:** <e.g. `<repo>/<task id>/<short-name>`>

## Notion data sources

| What | Data source |
| --- | --- |
| Tasks | `collection://<id>` |
| Epics | `collection://<id>` |
| Milestones | `collection://<id>` |
| PRs | `collection://<id>` |

## Properties

- **Task:** `<name>`, `<status>` (<options>), `<priority>` (<options>), `<type>` (<options>),
  `<repos>` (<options>), `<project relation>`, `<epic relation>`, `<milestone>`, `<PRs relation>`.
- **Epic:** `<name>`, `<milestone>`, `<status>` (<options>), `<repos>`.

## Step markers

- `(<marker>)`: <when a step gets it, e.g. it needs a service only reachable from the office>.
