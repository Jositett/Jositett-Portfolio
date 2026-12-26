#!/usr/bin/env node
/**
 * Stamps a new semver version across version.json, index.html, js/index.js,
 * manifest.webmanifest, and sw.js.
 * Usage: node scripts/bump-version.mjs 2.0.1
 */
import fs from 'node:fs';
import path from 'node:path';

const nextVersion = process.argv[2];
if (!nextVersion || !/^\d+\.\d+\.\d+$/.test(nextVersion)) {
  console.error('Usage: node scripts/bump-version.mjs <major.minor.patch>');
  process.exit(1);
}

const root = process.cwd();
const today = new Date().toISOString().slice(0, 10);

function updateFile(relPath, replacer) {
  const fullPath = path.join(root, relPath);
  const before = fs.readFileSync(fullPath, 'utf8');
  const after = replacer(before);
  fs.writeFileSync(fullPath, after, 'utf8');
  console.log(`Stamped ${relPath} -> v${nextVersion}`);
}

updateFile('version.json', () =>
  JSON.stringify({ name: 'jositett-portfolio', version: nextVersion, released: today }, null, 2) + '\n'
);

updateFile('index.html', (txt) =>
  txt
    .replace(/\?v=\d+\.\d+\.\d+/g, `?v=${nextVersion}`)
    .replace(/<span class="mono console-ver">v\d+\.\d+\.\d+<\/span>/g, `<span class="mono console-ver">v${nextVersion}</span>`)
);

updateFile('js/index.js', (txt) =>
  txt.replace(/const APP_VERSION = '\d+\.\d+\.\d+';/, `const APP_VERSION = '${nextVersion}';`)
);

updateFile('manifest.webmanifest', (txt) =>
  txt
    .replace(/"version": "\d+\.\d+\.\d+"/, `"version": "${nextVersion}"`)
    .replace(/\?v=\d+\.\d+\.\d+/g, `?v=${nextVersion}`)
);

updateFile('sw.js', (txt) =>
  txt
    .replace(/const CACHE_VERSION = '\d+\.\d+\.\d+';/, `const CACHE_VERSION = '${nextVersion}';`)
    .replace(/\?v=\d+\.\d+\.\d+/g, `?v=${nextVersion}`)
);
