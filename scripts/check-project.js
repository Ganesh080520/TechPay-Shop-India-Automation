const { readdirSync, readFileSync } = require('node:fs');
const { resolve, join } = require('node:path');
const { execFileSync } = require('node:child_process');

const root = resolve(__dirname, '..');
const excluded = new Set(['node_modules', 'test-results', 'playwright-report', 'artifacts']);
function check(directory) {
  let count = 0;
  for (const item of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory() && !excluded.has(item.name)) count += check(path);
    if (item.isFile() && item.name.endsWith('.js')) {
      execFileSync(process.execPath, ['--check', path]);
      count++;
    }
    if (item.isFile() && item.name.endsWith('.json')) JSON.parse(readFileSync(path, 'utf8'));
  }
  return count;
}

console.log(`Validated syntax for ${check(root)} JavaScript files.`);
