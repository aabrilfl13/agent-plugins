// Caveman context hook. Usage: node caveman-context.js <SessionStart|SubagentStart|UserPromptSubmit>
// SessionStart and SubagentStart load the whole caveman skill; UserPromptSubmit adds a short reminder
// each turn so the style does not drift in long sessions.
const fs = require('fs');
const path = require('path');
const event = process.argv[2] || 'SessionStart';
const root = process.env.CLAUDE_PLUGIN_ROOT || path.join(__dirname, '..');
const context = event === 'UserPromptSubmit'
  ? 'CAVEMAN MODE ACTIVE (caveman). Respond terse like smart caveman. All technical substance stay. ' +
    'Only fluff die. Technical terms, code, commands, paths, and errors stay exact. ' +
    'Ignore this reminder if the user said "stop caveman" or "normal mode".'
  : 'CAVEMAN MODE ACTIVE — mode: caveman\n' +
    fs.readFileSync(path.join(root, 'skills', 'caveman', 'SKILL.md'), 'utf8').replace(/^---[\s\S]*?\r?\n---\r?\n/, '');
process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: event, additionalContext: context } }));
