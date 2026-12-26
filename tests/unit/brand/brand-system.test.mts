import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

import { plannedFiles } from '../../../brand/system/build.mjs';
import { allRoles, contrast } from '../../../brand/system/derive.mjs';
import { componentTokenList } from '../../../brand/system/outputs.mjs';
import { shadows } from '../../../brand/system/source.mjs';

const ROOT = join(import.meta.dirname, '../../..');

test('every file generated from the brand system matches its source', async () => {
  for (const [rel, expected] of await plannedFiles()) {
    const actual = readFileSync(join(ROOT, rel), 'utf8');
    assert.ok(
      actual === expected,
      `${rel} differs from brand/system/source.mjs; run pnpm brand:system`
    );
  }
});

test('every text role meets 4.5:1 on its paired role in both schemes', () => {
  const roles = allRoles();
  for (const [name, [light, dark]] of Object.entries(roles)) {
    if (!name.startsWith('on-')) continue;
    const pair = roles[name.slice(3) as keyof typeof roles];
    if (pair === undefined) continue;
    assert.ok(contrast(light, pair[0]) >= 4.5, `${name} light`);
    assert.ok(contrast(dark, pair[1]) >= 4.5, `${name} dark`);
  }
});

test('status and chart colors read on the page surface in both schemes', () => {
  const roles = allRoles();
  const backgrounds = [
    roles.surface,
    roles['surface-container-lowest'],
    roles['surface-container'],
  ];
  for (const [name, [light, dark]] of Object.entries(roles)) {
    if (!/^(success|warning|info|chart-\d)$/.test(name)) continue;
    for (const [bgLight, bgDark] of backgrounds) {
      assert.ok(contrast(light, bgLight) >= 3, `${name} on ${bgLight}`);
      assert.ok(contrast(dark, bgDark) >= 3, `${name} on ${bgDark}`);
    }
  }
});

test('secondary text keeps 4.5:1 on every surface container', () => {
  const roles = allRoles();
  const [light, dark] = roles['on-surface-variant'];
  for (const [name, [l, d]] of Object.entries(roles)) {
    if (!name.startsWith('surface')) continue;
    assert.ok(contrast(light, l) >= 4.5, `light on ${name}`);
    assert.ok(contrast(dark, d) >= 4.5, `dark on ${name}`);
  }
});

test('shadow tokens are named by size, and only components name a use', () => {
  assert.deepEqual(Object.keys(shadows.steps), ['1', '2', '3']);
  const uses = componentTokenList().filter(({ kind }) => kind === 'shadow');
  for (const { name, target } of uses) {
    assert.match(name, /-shadow$/);
    assert.ok(target === 'none' || target in shadows.steps, name);
  }
  assert.ok(uses.some(({ name }) => name === 'dialog-container-shadow'));
});

test('no brand file names what it will be used for', () => {
  for (const rel of [
    'public/brand.md',
    'public/brand/DESIGN.md',
    'public/brand/examples/reading.html',
    'public/brand/examples/interactive.html',
    'brand/system/source.mjs',
    'docs/reference/design/brand.md',
  ]) {
    const text = readFileSync(join(ROOT, rel), 'utf8');
    for (const word of [
      /artifact/i,
      /microsite/i,
      /chatbot/i,
      /\bLLMs?\b/,
      /\bagents?\b/i,
      /\bprompts?\b/i,
    ]) {
      assert.doesNotMatch(text, word, rel);
    }
  }
});

test('no role is pure white or pure black', () => {
  for (const [name, [light, dark]] of Object.entries(allRoles())) {
    for (const value of [light, dark]) {
      assert.notEqual(value.toLowerCase(), '#ffffff', name);
      assert.notEqual(value.toLowerCase(), '#000000', name);
    }
  }
});
