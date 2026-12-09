# Epic template (page in the project's epics database)

Copy what is below the line into the body of the epic page, drop the sections that have nothing to
say, and keep the order. Text in `<angle brackets>` is to be replaced; the italic notes are guidance
and must not survive into the real page. Properties (name, milestone, status, repos) are set
on the page, not in the body. In GitHub the body is the epic issue's body, and its tasks are its
sub-issues.

---

<One paragraph: what this epic is, in plain words, what it depends on, which repos it edits and
whether it can start in parallel with another epic. Say the date of the last change.>

## Goal

<What is true once this is done, in the user's terms. Two or three sentences, then a short list of
the properties that matter. Not a task list: the epic's tasks are in its `Tasks` relation.>

## What hurts today

*(Only for an epic that replaces something that exists. Delete it otherwise.)*

- **<Symptom>.** <Why it happens, with the file or function that causes it, and where the fact comes
  from and when it was checked.>

## Design

<The shape of the solution, and a short "why this shape". A diagram when there are moving parts.>

## Options for <the open question>

*(Only when a real choice was open. Keep it after deciding: it is the record of why the others were
dropped.)*

| | Option | Pros | Cons |
| --- | --- | --- | --- |
| A | **<Option>** | <What it gives> | <What it costs> |
| B | **<Option>** | <…> | <…> |

**Decision (<YYYY-MM-DD>): <the choice>.** <Why, in one or two sentences.>

## Decisions

| | Question | Answer |
| --- | --- | --- |
| D1 | <The question as it was actually asked> | **<The answer>.** <Why, and the date. If it replaced an earlier answer, say what that was and when.> |

## Risks

- **<What can go wrong>.** <Why it could happen, and what keeps it small. The mitigation goes in the
  same bullet: a risk with no answer is a worry, not a plan.>

## Out of scope

- <What a reader will reasonably expect to find here and will not, with the reason.>
