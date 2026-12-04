// Run: node plugins/project-management/hooks/task-workflow-reminder.test.js
const assert = require('assert');
const { eventFor } = require('./task-workflow-reminder');
const bash = (command) => eventFor('Bash', { command });

assert.strictEqual(bash('git checkout -b kpp/KPP-12/thing origin/main'), 'branch');
assert.strictEqual(bash('git switch -c app/ABC-3/x'), 'branch');
assert.strictEqual(bash('git checkout main'), null);
assert.strictEqual(bash('gh pr create --title "ABC-3: x" --body y'), 'open');
assert.strictEqual(bash('gh api repos/o/r/pulls -f title=t -f head=b -f base=main'), 'open');
assert.strictEqual(bash('gh api repos/o/r/pulls?state=all'), null);
assert.strictEqual(bash('gh pr merge 5 --squash'), 'merge');
assert.strictEqual(bash('gh api -X PUT repos/o/r/pulls/5/merge'), 'merge');
assert.strictEqual(bash('gh pr close 5'), 'close');
assert.strictEqual(bash('gh api -X PATCH repos/o/r/pulls/5 -f state=closed'), 'close');
assert.strictEqual(bash('gh api -X PATCH repos/o/r/pulls/5 -F body=@b.md'), null);
assert.strictEqual(bash('git status'), null);
assert.strictEqual(eventFor('PowerShell', { command: 'gh pr create --title t --body b' }), 'open');
assert.strictEqual(eventFor('mcp__github__create_pull_request', {}), 'open');
assert.strictEqual(eventFor('mcp__github__merge_pull_request', {}), 'merge');
assert.strictEqual(eventFor('mcp__github__update_pull_request', { state: 'closed' }), 'close');
assert.strictEqual(eventFor('mcp__github__update_pull_request', { title: 'x' }), null);
// Codex: other shell tool names, argv arrays and `cmd`.
assert.strictEqual(eventFor('shell', { command: ['bash', '-lc', 'gh pr create --fill'] }), 'open');
assert.strictEqual(eventFor('shell_command', { command: 'gh pr merge 5' }), 'merge');
assert.strictEqual(eventFor('exec_command', { cmd: 'git switch -c app/ABC-3/x' }), 'branch');
assert.strictEqual(eventFor('exec_command', { cmd: 'ls -la' }), null);
assert.strictEqual(eventFor('github.create_pull_request', {}), 'open');
assert.strictEqual(eventFor('apply_patch', { input: 'gh pr create' }), null);
assert.strictEqual(eventFor(undefined, undefined), null);
console.log('ok');
