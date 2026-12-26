#!/usr/bin/env node
/**
 * Heavy-Lifting Pre-Deploy Integrity Audit
 * Checks: duplicate DOM IDs, JS getElementById <-> HTML ID contracts,
 * local static asset existence, version consistency across all files,
 * and Service Worker cache-poisoning guard.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(root, 'js/index.js'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
const versionJson = JSON.parse(fs.readFileSync(path.join(root, 'version.json'), 'utf8'));
const expectedVersion = versionJson.version;

// 1. Duplicate DOM IDs in index.html
const idCounts = new Map();
for (const m of html.matchAll(/\bid="([^"]+)"/g)) {
  const id = m[1];
  idCounts.set(id, (idCounts.get(id) || 0) + 1);
}
for (const [id, count] of idCounts.entries()) {
  if (count > 1) errors.push(`Duplicate DOM id="${id}" (${count} occurrences)`);
}

// 2. Every getElementById("...") in js/index.js must exist in HTML (or be dynamically created in JS)
for (const m of js.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)) {
  const id = m[1];
  const existsInHtml = idCounts.has(id);
  const createdInJs = new RegExp(`id=["']${id}["']`).test(js);
  if (!existsInHtml && !createdInJs) {
    errors.push(`JS references getElementById("${id}") which is missing from index.html`);
  }
}

// 3. Inline onclick handlers (if any) must be defined on window
for (const m of html.matchAll(/\bonclick="([a-zA-Z0-9_$]+)\(/g)) {
  const fn = m[1];
  if (!new RegExp(`window\\.${fn}\\s*=`).test(js)) {
    errors.push(`Inline onclick="${fn}(...)" has no matching window.${fn} definition`);
  }
}

// 4. Local asset existence check (href/src/srcset)
const assetRefs = new Set();
for (const m of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
  const raw = m[1].trim();
  if (
    raw.startsWith('http://') ||
    raw.startsWith('https://') ||
    raw.startsWith('#') ||
    raw.startsWith('mailto:') ||
    raw.startsWith('data:')
  ) {
    continue;
  }
  const clean = raw.split('?')[0].split(' ')[0];
  assetRefs.add(clean);
}
for (const rel of assetRefs) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing referenced local asset: ${rel}`);
  }
}

// 5. Version consistency check
const htmlVersions = [...html.matchAll(/\?v=(\d+\.\d+\.\d+)/g)].map((m) => m[1]);
for (const v of htmlVersions) {
  if (v !== expectedVersion) errors.push(`index.html asset ?v=${v} mismatches version.json (${expectedVersion})`);
}
if (!js.includes(`const APP_VERSION = '${expectedVersion}';`)) {
  errors.push(`js/index.js APP_VERSION mismatches version.json (${expectedVersion})`);
}
if (!sw.includes(`const CACHE_VERSION = '${expectedVersion}';`)) {
  errors.push(`sw.js CACHE_VERSION mismatches version.json (${expectedVersion})`);
}
if (manifest.version !== expectedVersion) {
  errors.push(`manifest.webmanifest version (${manifest.version}) mismatches version.json (${expectedVersion})`);
}

// 6. Service Worker cache-poisoning guard
if (!sw.includes('text/html') || !sw.includes('application/json')) {
  errors.push('sw.js is missing text/html or application/json cache-poisoning guard');
}

if (errors.length > 0) {
  console.error('INTEGRITY AUDIT FAILED:');
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  `INTEGRITY AUDIT PASSED: 0 errors | ${idCounts.size} unique DOM IDs | ${assetRefs.size} verified local assets | v${expectedVersion}`
);
