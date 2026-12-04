// Ponytail context hook. Usage: node ponytail-context.js <SessionStart|SubagentStart|UserPromptSubmit>
// SessionStart and SubagentStart load the whole ponytail skill; UserPromptSubmit adds a short reminder
// each turn so the style does not drift in long sessions.
const fs = require('fs');
const path = require('path');
const event = process.argv[2] || 'SessionStart';
const root = process.env.CLAUDE_PLUGIN_ROOT || path.join(__dirname, '..');
const context = event === 'UserPromptSubmit'
  ? 'PONYTAIL MODE ACTIVE (full). Smallest change that fully solves the task; reuse before writing; ' +
    'no unrequested abstractions. End with what you skipped or did not check. ' +
    'Ignore this reminder if the user said "stop ponytail" or "normal mode".'
  : 'PONYTAIL MODE ACTIVE — level: full\n' +
    fs.readFileSync(path.join(root, 'skills', 'ponytail', 'SKILL.md'), 'utf8').replace(/^---[\s\S]*?\r?\n---\r?\n/, '');
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext: context } }));
