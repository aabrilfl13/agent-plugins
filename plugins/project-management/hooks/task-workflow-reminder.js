// PostToolUse hook: after a command that creates a task branch or opens, merges or closes a pull
// request, remind the agent to update the tracker (Notion or GitHub) as the task-workflow skill says. It only adds context;
// it never blocks and never writes anything itself. Works in Claude Code (tool `Bash`, input
// `command`) and in Codex, whose shell tool and input field vary by version (`shell`,
// `shell_command`, `exec_command`; `command` as a string or an argv array, or `cmd`).
const EVENTS = {
  branch: 'A branch was created. If it is for a task, move the task to In Progress',
  open: 'A pull request was opened. If it carries tasks, move them to In Review; in Notion also ' +
    'create the PR row (linked to every task it carries, icon icons/git_green)',
  merge: 'A pull request was merged. Move its tasks to In Test (once all their PRs are merged) and, ' +
    'in Notion, set its PR row icon to icons/git_purple; ask before Done',
  close: 'A pull request was closed without merging. Move its tasks back to In Progress (unless ' +
    'another PR is open) and, in Notion, set its PR row icon to icons/git_red',
};

function commandText(input) {
  const c = input.command !== undefined ? input.command : input.cmd;
  if (Array.isArray(c)) return c.join(' ');
  return typeof c === 'string' ? c : null;
}

function eventFor(toolName, input) {
  input = input || {};
  toolName = String(toolName || '');
  if (/pull_request/.test(toolName)) {
    if (/merge_pull_request/.test(toolName)) return 'merge';
    if (/create_pull_request/.test(toolName)) return 'open';
    if (/update_pull_request/.test(toolName) && input.state === 'closed') return 'close';
    return null;
  }
  const c = commandText(input);
  if (c !== null) {
    if (/\bgh\s+pr\s+merge\b|\bgh\s+api\b.*\/pulls\/\d+\/merge\b/.test(c)) return 'merge';
    if (/\bgh\s+pr\s+close\b|\bgh\s+api\b.*\/pulls\/\d+\b.*state=closed/.test(c)) return 'close';
    if (/\bgh\s+pr\s+create\b|\bgh\s+api\b.*\/pulls\b.*\bhead=/.test(c)) return 'open';
    if (/\bgit\s+(checkout\s+-[bB]|switch\s+(-[cC]|--create|--force-create))\s/.test(c)) return 'branch';
  }
  return null;
}

module.exports = { eventFor };

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', (d) => { raw += d; });
  process.stdin.on('end', () => {
    let data = {};
    try { data = JSON.parse(raw); } catch { return; }
    const event = eventFor(data.tool_name, data.tool_input);
    if (!event) return;
    const context = `${EVENTS[event]}, following the task-workflow skill (project-management plugin). ` +
      'Skip this if the work has no task.';
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: context },
    }));
  });
}
