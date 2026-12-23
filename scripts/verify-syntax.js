'use strict';
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'arbicap-check-'));
const failures = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && entry.name.endsWith('.js')) check(full, fs.readFileSync(full, 'utf8'));
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      const html = fs.readFileSync(full, 'utf8');
      const scripts = html.matchAll(/<script(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi);
      let i = 0;
      for (const match of scripts) check(`${full} inline script ${i++}`, match[1]);
    }
  }
}
function check(label, source) {
  if (!source.trim()) return;
  const file = path.join(temp, `check-${Math.random().toString(36).slice(2)}.js`);
  fs.writeFileSync(file, source);
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) failures.push(`${label}\n${result.stderr || result.stdout}`);
  fs.rmSync(file, { force: true });
}
try {
  walk(root);
  if (failures.length) {
    console.error(failures.join('\n\n'));
    process.exitCode = 1;
  } else {
    console.log('Arbicap JavaScript and inline HTML script syntax checks passed.');
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
