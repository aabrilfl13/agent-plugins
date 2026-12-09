# The project structure in GitHub

Read this instead of the Notion parts of `SKILL.md` when the project's `.plan-writer.md` says
**`Tracker: GitHub`**. The levels and their meaning are the same; only where they live changes.
GitHub is then the source of truth: do not write the plan in Notion too.

`<O>/<R>` is the project's repo (the one its issues live in), `<org>` and `<n>` the owner and number
of its GitHub Project, `<P>` the task id prefix. All are in `.plan-writer.md`.

## Where each level lives

| Level | In GitHub | Title |
| --- | --- | --- |
| **Milestone** | a repo milestone (`due_on` = delivery date, `description` = its body) | `M<k> · <name>` |
| **Epic** | an issue with label `epic`, in its milestone | `E<k> · <name>` |
| **Task** | an issue, sub-issue of its epic, in the epic's milestone | `<P>-NN · <name>` |
| **Sub-task** | an issue, sub-issue of its parent task | `<P>-NN · <name>` |
| **Step** | a checkbox line in the task's body | — |
| **Sprint** | the Project's iteration field, if the project uses sprints | — |
| **PR** | the pull request itself (no separate row) | `<P>-NN: <PR title>` |
| **Status** | the Project's `Status` field (single select) | — |

- **Ids are not automatic.** The next `<P>-NN` is the highest `<P>-NN` in the repo's issue titles
  (`state=all`) plus one. Never reuse a number, even of a closed issue.
- **Labels:** `type:<type>` (one per issue; types as in `SKILL.md`, lowercase) and
  `priority:<low|medium|high>`. A label that does not exist yet is created, after the user's yes.
- **Blocked by:** an issue dependency, not text in the body.
- **Repos:** a task that spans two repos is one issue in `<O>/<R>`; the body names the other repo
  and each repo gets its own branch and PR.
- **Status options** are named in `.plan-writer.md` (usually `Ready`, `In progress`, `In Review`,
  `In Test`, `Done`). A new issue starts in `Ready`.
- **Done is closing the issue** (as completed), which the owner does. A dropped task is closed as
  not planned. The Project's built-in workflow "Item closed → Done" keeps the field in step.
- **A PR never closes an issue by itself:** its description says `Refs #<n>`, never `Closes`,
  `Fixes` or `Resolves`, so the task waits in `In Test` for the owner.

## Two kinds of access

1. **The repo** (issues, labels, milestones, sub-issues, dependencies, PRs): `gh api repos/<O>/<R>/…`.
   Works anywhere `gh` is signed in, cloud sessions included.
2. **The Project** (adding items, the `Status` and iteration fields): `gh project …`, which needs a
   token with the `project` scope (`gh auth refresh -s project`). Cloud sessions of Claude Code are
   bound to their repos and refuse it ("GraphQL is not available", "sessions are bound to their
   configured repositories").

When the Project is refused, do every repo write anyway and do not retry: end with one line per
issue telling the user what to set, with its link ("Mueve #41 a **In Review** en
https://github.com/orgs/<org>/projects/<n>"). Turning on the Project's built-in workflow
"Auto-add to project" for `<O>/<R>` makes new issues and PRs land in it without help.

## Commands

Issue and milestone numbers (`number`) go in paths; sub-issues and dependencies take the issue's
database id (`id` in the JSON that creating or reading the issue returns), never its number.

```bash
# Next task id
gh api "repos/<O>/<R>/issues?state=all&per_page=100&page=1" --jq '.[].title' | grep -oE '^<P>-[0-9]+' | sort -t- -k2 -n | tail -1

# Milestone
gh api repos/<O>/<R>/milestones -f title='M4 · <name>' -F description=@body.md -f due_on=2027-03-31T00:00:00Z

# Epic or task (prints number and id)
gh api repos/<O>/<R>/issues -f title='<P>-25 · <name>' -F body=@body.md \
  -f 'labels[]=type:feat' -f 'labels[]=priority:high' -F milestone=<milestone number> --jq '{number,id}'

# Make it a sub-issue of its epic (or of its parent task)
gh api repos/<O>/<R>/issues/<epic number>/sub_issues -F sub_issue_id=<task id>

# <n> is blocked by <m>
gh api repos/<O>/<R>/issues/<n>/dependencies/blocked_by -F issue_id=<id of m>

# Rewrite a body (tick a step), labels, close as Done
gh api -X PATCH repos/<O>/<R>/issues/<n> -F body=@body.md
gh api -X PATCH repos/<O>/<R>/issues/<n> -f state=closed -f state_reason=completed

# Read: one issue, its sub-issues, an epic's open tasks
gh api repos/<O>/<R>/issues/<n> --jq '{title,state,labels:[.labels[].name],milestone:.milestone.title,body}'
gh api repos/<O>/<R>/issues/<n>/sub_issues --jq '.[]|"#\(.number) \(.state) \(.title)"'
```

Project status (needs the `project` scope):

```bash
gh project view <n> --owner <org> --format json --jq .id                         # project id
gh project field-list <n> --owner <org> --format json \
  --jq '.fields[]|select(.name=="Status")|{id,options}'                           # field and option ids
gh project item-add <n> --owner <org> --url https://github.com/<O>/<R>/issues/<k> \
  --format json --jq .id                                                          # item id (returns the existing item if already there)
gh project item-edit --project-id <project id> --id <item id> \
  --field-id <status field id> --single-select-option-id <option id>
```

Write `body.md` in a scratch folder, not in the repo. Bodies follow the templates of `plan-writer`.

## Find the project

`.plan-writer.md` names the repo, the Project (`https://github.com/orgs/<org>/projects/<n>`) and the
status names. Read the structure from here, not from the issues. With no file, ask the user for the
repo and the Project and offer to save the file (shape: `project-config-template.md`).

## Create a new project in GitHub

One confirmation (name, prefix, repo, Project, language), then: the labels `epic`,
`type:<type>` and `priority:<p>` that are missing, and the `.plan-writer.md`. The Project itself and
its `Status` options are created by the user in the GitHub UI when the session cannot reach Projects:
say which options it needs.
