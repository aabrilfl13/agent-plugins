---
name: project-structure
description: The Notion structure every project shares — Project > Milestone > Epic > Task > Sub-task, plus Sprints and PRs — with each level's meaning, database, properties, options and relations, what a new page gets, and how to find a project's databases without exploring Notion. Also creates a new project in Notion with that structure. Use it when the user asks to create, set up or start a new project in Notion ("crea un proyecto nuevo llamado X en Notion"), and load it before creating or changing any milestone, epic, task, sub-task, sprint or PR row of any project (the plan-writer skill loads it).
---

# The project structure in Notion

Every project has the same shape in Notion, and this skill is that shape. Work from it: do not fetch
databases or open other milestones, epics or tasks to learn the structure. What belongs to one
project only (its prefix, its database ids, its repos, where it differs from this) is in
**`.plan-writer.md`** at the root of its repo.

`<P>` below is the project's task id prefix (2 to 10 capital letters). `<Name>` is the project's name.

## The levels

| Level | What it is | Database |
| --- | --- | --- |
| **Project** | One product or client, with its own task ids | the workspace's projects database (usually titled `Projects`) |
| **Milestone** | A delivery: what is true for the user once it lands, with a date | `<P> Milestones` |
| **Epic** | One change, whole: goal, design, decisions, risks. Belongs to one milestone | `<P> Epics` |
| **Task** | One slice that fits one branch and one PR. Belongs to one epic | `<P> Tasks` |
| **Sub-task** | A task under a bigger task (`Parent-task`), each with its own branch and PR | `<P> Tasks` |
| **Step** | One small, testable, committable thing inside a task's PR | a checkbox line in the task's body |
| **Sprint** | A time window, usually a week, that tasks are planned into | `<P> Sprints` |
| **PR** | One GitHub pull request, linked to every task it carries | `<P> PRs` |

- **Step or sub-task?** A step is done inside its task's PR. When a task turns into several
  deliverables, each with its own PR (a research that finds several fixes, a "fix X" that is really
  five fixes), they become sub-tasks of it. The parent is done when its sub-tasks are.
- A task's id is `<P>-NN` (`Task ID`). Write it whole and link it to its page when you mention it.
- One change that spans two repos is still one task: tick both in `Repos`.

## Databases and properties

Names are exact. Options are listed in order, with the colour used when creating them. Relations are
set with page URLs; the other side of a two-way relation fills itself in.

**`<P> Milestones`**
- `Name` (title)
- `Status` (status): Planning (gray, to-do, default), In Progress (blue, in progress), Done (green, complete)
- `Delivery date` (date; set as `date:Delivery date:start`)
- `Epics` (relation, the other side of the epic's `Milestone`)
- `All Tasks` (relation, the other side of the task's `Milestone`)
- `Progress` (rollup of the epics' `Status`, percent complete; read-only)

**`<P> Epics`**
- `Name` (title)
- `Status` (status): same options as the milestones
- `Milestone` (relation to `<P> Milestones`, two-way with `Epics`)
- `Repos` (multi-select: the project's repos)
- `Tasks` (relation, the other side of the task's `<P> Epic`)
- `Progress` (rollup of the tasks' `Status`, percent complete; read-only)

**`<P> Tasks`**
- `Task name` (title), `Task ID` (unique id with prefix `<P>`; read-only)
- `Status` (status): Ready (gray, to-do, default); In Progress (blue), On Hold (orange), In Review
  (purple), In Test (yellow), all in progress; Done (green), Archived (gray), Closed (red), all complete
- `Priority` (select): Low (green), Medium (yellow), High (red)
- `Type` (multi-select): Research (purple), Bug (green), Fix (yellow), Feat (blue), Refactor (default)
- `Repos` (multi-select: the project's repos)
- `Assignee` (person), `Due` (date)
- `Projects` (relation to `Projects`, two-way with `<P> Tasks` there)
- `<P> Epic` (relation to `<P> Epics`, two-way with `Tasks`)
- `Milestone` (relation to `<P> Milestones`, two-way with `All Tasks`)
- `<P> Sprint` (relation to `<P> Sprints`, two-way with `Tasks`)
- `PRs` (relation to `<P> PRs`, two-way with `Tasks`)
- `Parent-task` / `Sub-tasks` and `Blocked By` / `Is Blocking` (relations between tasks)

**`<P> Sprints`**
- `Name` (title, `Sprint N`)
- `Status` (status): Planning (gray, to-do, default), Active (blue, in progress), Done (green, complete)
- `Window` (date range; set `date:Window:start` and `date:Window:end`)
- `Tasks` (relation, the other side of the task's `<P> Sprint`)

**`<P> PRs`**
- `Name` (title, `<repo> #<n>: <PR title>`)
- `Repo` (select: the project's repos)
- `URL` (url; set as `userDefined:URL`)
- `Tasks` (relation, the other side of the task's `PRs`)
- Its icon is a git icon coloured by the PR's state (`task-workflow` says which).

## What a new page gets

- **Milestone:** an emoji icon, `Status` Planning, `Delivery date` when there is one.
- **Epic:** `Milestone`, `Status` Planning, `Repos`.
- **Task:** `Projects` = the project page (always), `<P> Epic`, `Milestone` (the epic's milestone,
  set on the task too), `<P> Sprint`, `Status` Ready, `Priority`, `Type`, `Repos`.
- **Sub-task:** what a task gets, plus `Parent-task`; same epic and milestone as its parent.
- **Sprint of a new task:** the sprint with `Status` Active, unless the user names another. Sprints
  change every week, so query the sprints database for it: that is data, not structure. If the work
  starts after it ends, use the next one. Ask before creating a sprint.
- **PR:** `Name`, `Repo`, `URL`, and `Tasks` = every task the PR carries.

Create parents first (milestone, then its epics, then their tasks) so each page can point at its
parent's URL.

## Find the project's databases

1. **`.plan-writer.md` at the root of the repo.** It has the prefix, the project page, the data
   source ids and the repos, and says where the project differs from this skill (older projects
   do). Work from it with no fetch. Where it disagrees with this skill, the file wins.
2. **No file, or the work is for another project:** search Notion for the project's page by name
   (a row of the projects database) and fetch it once: it lists its databases (`<P> Milestones`, `<P> Epics`,
   `<P> Tasks`, `<P> Sprints`, `<P> PRs`). Use their ids, and offer to save a `.plan-writer.md` in
   the repo (shape: `references/project-config-template.md`; show it and ask first).
3. **Go back to Notion for the structure only** when a write is refused for a name, option or id,
   or the user says the structure changed. Fetch that one database, retry, and update the project's
   `.plan-writer.md` (or this skill, when every project changed) so the next run does not look again.

## Create a new project

When the user asks for a new project ("create a new project called X"), follow
`references/new-project.md`: one confirmation, then the project page, its five databases with the
properties above, and its `.plan-writer.md`.

## The rule that comes first: show, then ask

Notion is the team's tracker. Before creating or changing anything there, show the user what will
change and wait for a yes. The only exception is the status and PR updates of the `task-workflow`
skill, which follow a flow the user already agreed to.
