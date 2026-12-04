---
name: plan-writer
description: Write and update a project's plans in Notion — milestones, epics, tasks, sub-tasks and their checklists of steps — with the project's task id prefix (for example KPP-NN), the PR links and the status rules. It loads the project-structure skill for the shared Notion structure and the repo's `.plan-writer.md` for the project's own ids, so nothing has to be looked up in Notion first. Use this skill whenever the user asks to plan a piece of work, write or restructure a plan, open a new milestone or epic, add or split a task, mark a step done, or record a decision — even when they only say "plan this", "add this to the plan", "write it down" or "create a milestone, epics and tasks for X", without naming any format.
---

# Writing plans in Notion

Plans and tasks live in **Notion**, not in the repo. This skill reads and writes Notion with the
Notion MCP tools (`notion-search`, `notion-fetch`, `notion-create-pages`, `notion-update-page`,
`notion-query-data-sources`). It never creates a plan page in the repo.

A plan is read by the user, who may not be a programmer and decides what gets built next, and by
whoever picks the task up. Say plainly where the work stands, and explain **why** each choice was
made, not only what it is.

## Step 0: load the structure and the project

1. **Load the `project-structure` skill** (same plugin) before anything else. It defines the levels
   (milestone, epic, task, sub-task, step, sprint, PR), their databases and properties, what each new
   page gets, and how to find the project's databases.
2. **Read `.plan-writer.md`** at the root of the repo, as `project-structure` says: the project's
   prefix, database ids and repos, plus what this skill uses from it: the language plans are written
   in, where the docs of what is built live, the branch name and the project's step markers. Where it
   disagrees with this skill, the file wins.

The project's domain rules are not in that file: they live in the repo's `AGENTS.md` / `CLAUDE.md`,
which you already follow.

Work from those two: do not fetch the databases, and do not open other milestones, epics or tasks to
learn the structure or the format. The structure is in `project-structure` and the format of each
page is in `references/`.

One task = one branch = one PR. A change that spans two repos is still **one** task: tick both in
the repos property and open a branch in each repo with the same task id.

## The rule that comes first: show, then ask

**Notion is the tracker, and writing in it is visible to the team.** Before creating or changing
anything there, show the user exactly what will change (the page, the properties, the text) and wait
for a yes. This holds for every write: a new task, a status change, a rewritten body, a new property.
Do not edit Notion without that yes.

## Before writing anything

1. **Find the task first.** Search Notion for it. If there is none, ask once: "There is no task for
   this. Do you want me to write a plan and create the tasks?" If the answer is no, the user works
   step by step with no task, and nothing is written in Notion.
2. **Read the parent.** Open the milestone or epic the new page goes under, for what it already
   decided, so the new page does not contradict it. Do not open other pages to copy the format: it is
   in `references/`.
3. **Find out what is true.** A plan that guesses is worse than no plan. Read the code the plan
   touches and say where a fact comes from and when it was checked ("read from the code on
   2026-11-18"). When the code and a plan disagree, the code wins.
4. **Ask the user what you cannot read** (deadlines, priorities, which of two designs they want),
   once, in a short list.

## Creating a milestone, an epic, a task

Use `references/milestone-template.md`, `references/epic-template.md` and
`references/task-template.md` for the body. Create pages with `notion-create-pages` using the
project's data source id as parent, and set what `project-structure` lists under "What a new page
gets". Create a milestone, then its epics, then their tasks, so each one can point at its parent's
URL.

- **Milestone body:** what is delivered and why, the date it was created and the delivery date, the
  decisions taken (dated, with who took them) and, for a long one, its phases. The design lives in
  its epics.
- **Epic body:** goal, what hurts today (only if it replaces something), design, options and
  decisions (`D1`, `D2`, …, each with its date), risks, out of scope. Skip a section with nothing to
  say. Keep a decided options table: it is the record of why the others were dropped.
- **Task body:** why it exists, the steps as a checklist, and a "Done when". A task is small. If the
  steps do not fit one branch and one PR, split it: into separate tasks, or into sub-tasks of it when
  they only make sense together (see `project-structure`). A sub-task's body is a task's body.
- **Name the task for what it delivers**, as the title of a PR would: "Endpoint: POST /create-folder",
  not "Work on folders". Set type, priority, repos, project and epic when it has one.
- Start it in `Ready`, in the sprint `project-structure` says (usually the active one).

## Writing steps

A step is **one concern, small enough to test and commit on its own**. If it cannot be checked when
it is done, it is a wish; split it. Say how it is checked when that is not obvious: `(offline,
testable)`, `(needs the real database)`, or the project's own step markers from `.plan-writer.md`.
Running a real server, script or database is part of a step only when the step says so.

When a step is done, tick it and append what actually happened, dated, with the names a reader needs
to find it. When it landed only in part, say **Not done:** and why.

## Status follows the PR

The status names are the ones in `project-structure`.

- Task starts as **Ready**; **In Progress** when the work begins.
- **In Review** as soon as its PR is open. Create the PR's row in the project's PRs database (no
  GitHub sync does it) and link it to **every task the PR relates to**.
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
  docs of what is built (named in `.plan-writer.md`); do not leave the truth only in the task.
- **Never renumber or reuse a step number** other pages link to. A dropped step is struck through
  with the reason.
- **Do not fold extra work into a task.** A fix or refactor found on the way becomes a new task.

## Finishing

Stop and tell the user, in a few lines: what you created or changed in Notion (with links), what you
checked, and what you did not. Do not start building what you just planned unless they ask.
