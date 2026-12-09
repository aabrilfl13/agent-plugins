# Task template (page in the `Tasks` database)

Copy what is below the line into the body of the task page. A task stays short: design, decisions
and risks live in the epic, so they are in one place and the reader is not told the same thing
twice. Properties (name, status, priority, type, repos, project, epic) are
set on the page, not in the body. One task is one branch (`<repo>/<task id>/<short-name>`) and one PR.
In GitHub the body is the task issue's body; properties are its labels, milestone, parent and the
Project's fields, and the steps stay checkboxes.

---

<Why this task exists, in one short paragraph, and which decision of the epic it carries out. What
must happen first, with a link to that task. Whether it can be done and tested from home.>

## Steps

- [ ] 1. **<What changes, said in the bold part alone>:** <the detail: which file, which rule, what
  the check is> (<offline, testable | needs the real database>)
- [ ] 2. **<…>:** <…>
- [x] 3. **<…>:** <…> Done <YYYY-MM-DD>: <what was actually built, with the names a reader needs to
  find it in the code>. **Not done:** <the part that did not land, and why>

## Done when

- <A check someone can run or look at, not a feeling.>

<!--
Rules worth keeping in mind here:
- One concern per step, small enough to test and commit on its own.
- Never renumber or reuse a step number. A dropped step says so and keeps its number.
- Running a real server, script or database is part of a step only when the step says so.
- When the work changed shape on the way, update the step text to describe what was built and keep
  the original intent in the sentence after `Done`.
- Status follows the PR: In Review when it is open, In Test when merged. Done is the user's.
-->
