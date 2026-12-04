# Project config template (`.plan-writer.md`)

Copy what is below the line to `.plan-writer.md` at the root of the project's repo. When the project
has several repos, the same file goes in each. It holds only what is this project's own: the
structure every project shares is in the `project-structure` skill. Drop a section the project does
not need.

---

# Project config: <Name>

Read by the `project-structure` and `plan-writer` skills of the `project-management` plugin
(marketplace `aabrilfl13/agent-plugins`). The structure is the standard one in `project-structure`;
this file has only what is <Name>'s own. Ids read from Notion on <YYYY-MM-DD>. <The same file is in
<repos>: a change goes to all of them.>

- **Task id prefix:** `<P>` (`<P>-NN`)
- **Project page:** <Notion URL>
- **Repos** (options of `Repos` and `Repo`): <repo>, <repo>
- **Plans are written in:** <English | Spanish>
- **Docs of what is built:** <path in the repo, e.g. `docs/reference/`, or "none">
- **Branch name:** <e.g. `<repo>/<task id>/<short-name>`>
- **Sprints:** <e.g. one week, Wednesday to Tuesday | not used>

## Data sources

| What | Data source |
| --- | --- |
| <P> Milestones | `collection://<id>` |
| <P> Epics | `collection://<id>` |
| <P> Tasks | `collection://<id>` |
| <P> Sprints | `collection://<id>` |
| <P> PRs | `collection://<id>` |

## Differences from the standard

*(Only what a write would get wrong if it followed `project-structure`. Delete the section when
there is none.)*

- <e.g. the tasks database is titled `Tasks`, not `<P> Tasks`.>

## Step markers

- `(<marker>)`: <when a step gets it, e.g. it needs a service only reachable from a private network>.
