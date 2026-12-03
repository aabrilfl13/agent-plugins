---
name: plan-writer
description: Write and update a project's plans in Notion — milestones, epics, tasks and their checklists — in the Milestone > Epic > Task format, with the project's task id prefix (for example KPP-NN), the PR links and the status rules. The project's own Notion databases and prefix come from `.plan-writer.md` in the repo. Use this skill whenever the user asks to plan a piece of work, write or restructure a plan, open a new milestone or epic, add or split a task, mark a step done, or record a decision — even when they only say "plan this", "add this to the plan", "write it down" or "create a milestone for X", without naming any format.
---

# Writing plans in Notion

Plans and tasks live in **Notion**, not in the repo. This skill reads and writes Notion with the
Notion MCP tools (`notion-search`, `notion-fetch`, `notion-create-pages`, `notion-update-page`,
`notion-update-data-source`). It never creates a plan page in the repo.

A plan is read by the user, who may not be a programmer and decides what gets built next, and by
whoever picks the task up. Say plainly where the work stands, and explain **why** each choice was
made, not only what it is.

## Step 0: load the project's config

This skill is shared by many projects. Everything that belongs to one project lives in
**`.plan-writer.md`** at the root of the repo you are working in:

- the project's name and its **task id prefix** (`KPP`, `FEMM`, …);
- the Notion **data sources** (tasks, epics, milestones, PRs) and the project page;
- the **property names** and their options (status, type, priority, repos, epic relation…);
- which levels the project uses (some have no epics or milestones);
- where the docs of what is built live, the language plans are written in, and the project's own
  step markers.

The project's domain rules are not in this file: they live in the repo's `AGENTS.md` / `CLAUDE.md`,
which you already follow.

Read it before anything else. **Where it disagrees with this skill, the config wins.**

If the file is missing, or the work belongs to a project the file does not cover:

1. Ask the user which Notion project or task database it belongs to.
2. Find it with `notion-search`, read the data sources with `notion-fetch`, and draft the config
   from what is really there (use the shape in `references/project-config-template.md`).
3. Show the draft and ask whether to save it in the repo. Write it only on a yes.

## The shape

| Shape | What it is | Where in Notion |
| --- | --- | --- |
| **Milestone** | A delivery: a group of epics with a date | the project's milestones database |
| **Epic** | One change, whole: goal, design, decisions, risks | the project's epics database, related to a milestone |
| **Task** | One slice that fits one branch and one PR | the project's tasks database, related to an epic |
| **Step** | One small, testable, committable thing | a checkbox line inside the task's body |

A project without epics or milestones uses only tasks and steps.

One task = one branch = one PR. A change that spans two repos is still **one** task: tick both in
the repos property and open a branch in each repo with the same task id.

Task ids carry the **project's** prefix, because each project has its own task database. Write the
id whole and **link it to its Notion page** whenever you mention it in chat, never bare.

Check the data source ids and property names with `notion-fetch` before relying on them: they can
change. Relations are set with page URLs.

## The rule that comes first: show, then ask

**Notion is the tracker, and writing in it is visible to the team.** Before creating or changing
anything there, show the user exactly what will change (the page, the properties, the text) and wait
for a yes. This holds for every write: a new task, a status change, a rewritten body, a new property.
Do not edit Notion without that yes.

## Before writing anything

1. **Find the task first.** Search Notion for it. If there is none, ask once: "There is no task for
   this. Do you want me to write a plan and create the tasks?" If the answer is no, the user works
   step by step with no task, and nothing is written in Notion.
2. **Read the neighbours.** Open the closest epic and one of its tasks, and match their voice. They
   are the real specification of the format; this skill is the summary.
3. **Find out what is true.** A plan that guesses is worse than no plan. Read the code the plan
   touches and say where a fact comes from and when it was checked ("read from the code on
   2026-11-18"). When the code and a plan disagree, the code wins.
4. **Ask the user what you cannot read** (deadlines, priorities, which of two designs they want),
   once, in a short list.

## Creating a milestone, an epic, a task

Use `references/epic-template.md` and `references/task-template.md` for the body. Create pages with
`notion-create-pages` using the data source id as parent; fetch the data source first for the exact
property names.

- **Epic body:** goal, what hurts today (only if it replaces something), design, options and
  decisions (`D1`, `D2`, …, each with its date), risks, out of scope. Skip a section with nothing to
  say. Keep a decided options table: it is the record of why the others were dropped.
- **Task body:** why it exists, the steps as a checklist, and a "Done when". A task is small. If the
  steps do not fit one branch and one PR, split it.
- **Name the task for what it delivers**, as the title of a PR would: "Endpoint: POST /create-folder",
  not "Work on folders". Set type, priority, repos, project and epic when it has one.
- Start it in the project's first status (usually `Ready`).

## Writing steps

A step is **one concern, small enough to test and commit on its own**. If it cannot be checked when
it is done, it is a wish; split it. Say how it is checked when that is not obvious: `(offline,
testable)`, `(needs the real database)`, or the project's own step markers from the config. Running a real server, script
or database is part of a step only when the step says so.

When a step is done, tick it and append what actually happened, dated, with the names a reader needs
to find it. When it landed only in part, say **Not done:** and why.

## Status follows the PR

Use the project's status names; the usual ones are these.

- Task starts as **Ready**; **In Progress** when the work begins.
- **In Review** as soon as its PR is open. If the project has a PRs database, create the PR's row
  (no GitHub sync does it) and link it to **every task the PR relates to**.
- **In Test** when its PR is merged. For a task that spans two repos, only when both PRs are merged.
- **The PR row's icon follows the PR's state on GitHub**, set with `notion-update-page`
  (`update_properties`, `icon` only): `icons/git_green` open, `icons/git_gray` draft,
  `icons/git_red` closed without merging, `icons/git_purple` merged.
- **Done** is the user's, after checking it. **Never set Done yourself.**
- The PR description carries the task id and its Notion link. With no task, it says it has none.
- Leave tasks in **Done** alone: they are history and may be stale.

## House rules

- **Dates are absolute**, `YYYY-MM-DD`. Never "last week": these pages are read months later.
- **Say what is built and what is planned**, in those words. When a plan lands, update the project's
  docs of what is built (named in the config); do not leave the truth only in the task.
- **Never renumber or reuse a step number** other pages link to. A dropped step is struck through
  with the reason.
- **Do not fold extra work into a task.** A fix or refactor found on the way becomes a new task.

## Finishing

Stop and tell the user, in a few lines: what you created or changed in Notion (with links), what you
checked, and what you did not. Do not start building what you just planned unless they ask.
