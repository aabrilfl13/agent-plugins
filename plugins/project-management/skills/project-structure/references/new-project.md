# Create a new project in Notion

Builds a project with the structure in `SKILL.md`: a row in the workspace's projects database, and
under it the five databases.

In the statements below, `<P>` is the prefix, `<Name>` the project's name, `<repos>` the repo
options, `<projects-ds>` the data source id of the projects database, and `<…-ds>` the data source
id of a database created in an earlier step: the UUID of the `collection://…` URL that
`notion-create-database` returns.

## 0. Find the projects database

Search Notion for the database the workspace keeps its projects in (usually titled `Projects`) and
fetch it once for its data source id and title property. If there is none, or more than one could be
it, ask the user. If they have none, offer to create one (`notion-create-database` with
`database_type` `projects`) before going on.

## 1. Confirm, once

Show this and wait for a yes. Fill in what the user did not say with the default, and say it is one.

- **Name:** as the user wrote it.
- **Prefix:** 2 to 10 capital letters, starting with a letter (default: the first three letters of
  the name). Each prefix can be used by one database only in the workspace: if creating the tasks
  database is refused because the prefix is taken, ask for another.
- **Repos:** the options of `Repos` (default: one, the name in lowercase).
- **Icon:** one emoji.
- **Plans are written in:** English (default) or Spanish.

## 2. The project page

`notion-create-pages` with parent `data_source_id` `<projects-ds>`, its title property set to
`<Name>`, the icon, and `full_width` true. Keep its URL and id.

## 3. The databases

`notion-create-database` with parent `page_id` = the project page, not inline, in this order (each
needs the ids of the ones before). Colours of `<repos>`: blue, purple, orange, gray, green, brown, in
that order.

**Milestones**, title `<P> Milestones`, description `<Name> delivery milestones`:

```sql
CREATE TABLE ("Name" TITLE,
  "Status" STATUS('Planning':gray:to_do, 'In Progress':blue:in_progress, 'Done':green:complete),
  "Delivery date" DATE)
```

**Epics**, title `<P> Epics`, description `<Name> epics, grouped under a <P> Milestone`:

```sql
CREATE TABLE ("Name" TITLE,
  "Status" STATUS('Planning':gray:to_do, 'In Progress':blue:in_progress, 'Done':green:complete),
  "Milestone" RELATION('<milestones-ds>', DUAL 'Epics'),
  "Repos" MULTI_SELECT('<repo>':blue))
```

**Sprints**, title `<P> Sprints`, description `<Name> sprints: time windows for delivering tasks`:

```sql
CREATE TABLE ("Name" TITLE,
  "Status" STATUS('Planning':gray:to_do, 'Active':blue:in_progress, 'Done':green:complete),
  "Window" DATE)
```

**PRs**, title `<P> PRs`, description `GitHub PRs linked to <P> Tasks. One row per PR, can relate to
one or more tasks.`:

```sql
CREATE TABLE ("Name" TITLE, "Repo" SELECT('<repo>':blue), "URL" URL)
```

**Tasks**, title `<P> Tasks`, description `<Name> tasks (Task ID prefix <P>), grouped under <P> Epics
and <P> Milestones`:

```sql
CREATE TABLE ("Task name" TITLE,
  "Task ID" UNIQUE_ID PREFIX '<P>',
  "Status" STATUS('Ready':gray:to_do, 'In Progress':blue:in_progress, 'On Hold':orange:in_progress,
    'In Review':purple:in_progress, 'In Test':yellow:in_progress, 'Done':green:complete,
    'Archived':gray:complete, 'Closed':red:complete),
  "Priority" SELECT('Low':green, 'Medium':yellow, 'High':red),
  "Type" MULTI_SELECT('Research':purple, 'Bug':green, 'Fix':yellow, 'Feat':blue, 'Refactor':default),
  "Repos" MULTI_SELECT('<repo>':blue),
  "Assignee" PEOPLE,
  "Due" DATE,
  "Projects" RELATION('<projects-ds>', DUAL '<P> Tasks'),
  "<P> Epic" RELATION('<epics-ds>', DUAL 'Tasks'),
  "Milestone" RELATION('<milestones-ds>', DUAL 'All Tasks'),
  "<P> Sprint" RELATION('<sprints-ds>', DUAL 'Tasks'),
  "PRs" RELATION('<prs-ds>', DUAL 'Tasks'))
```

## 4. What needs the tasks database

`notion-update-data-source` on each:

- **Tasks**, the relations between tasks:
  `ADD COLUMN "Parent-task" RELATION('<tasks-ds>', DUAL 'Sub-tasks' 'sub-tasks'); ADD COLUMN "Blocked By" RELATION('<tasks-ds>', DUAL 'Is Blocking' 'is-blocking')`
- **Epics:** `ADD COLUMN "Progress" ROLLUP('Tasks', 'Status', 'percent_per_group')`
- **Milestones:** `ADD COLUMN "Progress" ROLLUP('Epics', 'Status', 'percent_per_group')`

If a `Progress` rollup is refused, go on without it and tell the user to add it by hand (property
type Rollup, relation `Tasks` or `Epics`, property `Status`, calculate "Percent per group",
"Complete").

Then the page layouts, with `page_layout`:

- **Tasks:** `{"main":[{"type":"cover"},{"type":"title"},{"type":"properties","properties":[{"property":"Task ID","visibility":"hide_if_empty"},{"property":"Assignee"},{"property":"Status"},{"property":"Due"},{"property":"Priority"},{"property":"Type"},{"property":"Milestone","visibility":"hide_if_empty"},{"property":"<P> Epic","visibility":"hide_if_empty"},{"property":"Parent-task","visibility":"hide_if_empty"},{"property":"Blocked By","visibility":"hide_if_empty"},{"property":"Is Blocking","visibility":"hide_if_empty"},{"property":"Projects","visibility":"hide"},{"property":"PRs","visibility":"hide_if_empty"},{"property":"Repos"},{"property":"<P> Sprint","visibility":"hide_if_empty"},{"property":"Sub-tasks"}]},{"type":"discussions"},{"type":"editor"}]}`
- **Epics:** properties `Status`, `Milestone`, `Progress`, `Repos`, `Tasks`, in that shape.
- **Milestones:** properties `Status`, `Delivery date`, `Progress`, `Epics`, `All Tasks`, in that shape.

## 5. The task template

`notion-create-pages` with parent `data_source_id` = `<tasks-ds>`, `as_template` true, icon
`icons/clipping_lightgray`, properties `{"Task name": "Task", "Projects": ["<project page URL>"],
"Status": "Ready"}`, plus `"Repos": ["<repo>"]` when the project has one repo. New tasks made by hand
in Notion then start linked to the project.

## 6. The config and the check

1. Fetch the project page once: it must list the five databases. Fix what is missing.
2. Draft `.plan-writer.md` from `references/project-config-template.md` with the ids. If the
   project's repo is the one you are working in, show it and ask to save it there; otherwise show
   it and say it goes at the root of the project's repo.
3. Tell the user, in a few lines: the project's link, the five databases, the prefix, and anything
   that could not be made (a rollup, a layout). The `Projects` database has no `<P> Progression`
   rollup for the new project: say so, it is added by hand if wanted.
