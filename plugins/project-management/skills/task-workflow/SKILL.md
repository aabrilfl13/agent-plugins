---
name: task-workflow
description: Keep a project's tasks in step with the work, in Notion (tasks and PR rows) or GitHub (the issue's Status in the GitHub Project) — In Progress when work on a task starts, In Review when its PR opens (with the PR's row linked to every task it carries and a green git icon), In Test when the PR is merged (purple icon), a red icon when it is closed without merging, and Done only on the user's yes when there is nothing to test. Use it whenever you start working on a task (a task id such as `<P>-NN`, "work on…", "start…"), create its branch, open, merge or close a pull request, when the user says a PR was merged or closed, or asks to sync the tasks with the PRs.
---

# Task workflow: statuses and PRs

The usual flow of a project is: an idea becomes milestones, epics and tasks (the `plan-writer`
skill); then each task is worked on, and its task (and, in Notion, its PR rows) follows the work. This skill is
that second part. Load the `project-structure` skill first: it has the status names, the databases,
the PR row's properties and the project's `.plan-writer.md`.

**These updates are the flow the user agreed to: make them without asking**, and say in one line
what changed, with links. Everything else in the tracker (new pages, rewritten text, a new property)
still follows show-then-ask. The one exception inside this flow is **Done**: only on the user's yes.

## Find the task

From the branch name (`<repo>/<P>-NN/<short-name>`), the PR title (`<P>-NN: …`) or the PR
description. If none has a task id, ask once. With no task, nothing is written in the tracker, and
the PR description says it has no task.

## The flow

The table is for Notion. For GitHub, see "In GitHub" below.

| When | The task | The PR row |
| --- | --- | --- |
| Work on the task starts (its branch is created, or the first change) | **In Progress** | — |
| A PR is opened, draft or not | **In Review** | Create it: `Name` `<repo> #<n>: <PR title>`, `Repo`, `URL`, `Tasks` = **every** task the PR carries. Icon `icons/git_green` |
| The PR is merged | **In Test**, once all its PRs are merged (a task in two repos has two) | Icon `icons/git_purple` |
| The PR is closed without merging | Back to **In Progress** if it has no other open PR; if the work was dropped, ask whether to set **Closed** | Icon `icons/git_red` |
| Nothing is left to test by hand | **Done**, only after the user says yes | — |

- **The icon shows the PR's state at a glance:** green open, purple merged, red closed without
  merging. Set it with `notion-update-page` (`update_properties` with the icon only).
- **Done:** after the merge, read the task's "Done when". If every check already ran (tests in CI,
  the review) and nothing needs a hand test in a real environment, ask once: "Nothing left to test:
  move `<P>-NN` to Done?" Otherwise leave it in **In Test**: the user tests it and moves it.
- When a step of the task is done, tick it in the task's body, as `plan-writer` says.
- The PR description carries the task id with its Notion link, and every other task it relates to.
- Leave tasks in **Done** alone: they are history and may be stale.

## In GitHub

When `.plan-writer.md` says `Tracker: GitHub`, the task is an issue and the PR is the pull request
itself: there is no PR row and no icon. The status is the Project's `Status` field, set with the
commands of `project-structure/references/github.md`.

| When | The task issue's `Status` |
| --- | --- |
| Work starts (branch created, or the first change) | **In progress** (the option names in `.plan-writer.md` win) |
| A PR is opened, draft or not | **In Review**. The PR description has `Refs #<n>` for every task it carries, never `Closes`/`Fixes`/`Resolves` |
| The PR is merged | **In Test**, once all its PRs are merged |
| The PR is closed without merging | Back to **In progress** if it has no other open PR; if the work was dropped, ask whether to close the issue as not planned |
| Nothing is left to test by hand | **Done** = close the issue as completed, only after the user says yes |

When the session cannot reach the Project (cloud sessions cannot), do not retry: tell the user in
one line which status to set, with the issue and Project links. To sync, list the open issues in
`In Review` (from the Project when reachable; otherwise the open PRs whose description has
`Refs #<n>`) and read each PR's `merged_at` and `state`.

## Merges happen when no agent is watching

The user usually merges on GitHub, so the merge or close row of the table may not happen in the
session that opened the PR.

- **If the session can follow the PR** (for example, Claude Code on the web can subscribe to a PR's
  activity), do it after opening the PR, and apply the table when the merge or close arrives.
- **Otherwise, sync.** When work on a project starts, when the user says a PR was merged or closed,
  and when the user asks ("sync the tasks", "sincroniza las PRs"): query the project's tasks in
  **In Review**, read each of their PR rows' (in GitHub, their PRs') state on GitHub (`gh api
  repos/<owner>/<repo>/pulls/<n>`: `merged_at`, `state`), and apply the table to what changed.
  Report what moved in a few lines.
