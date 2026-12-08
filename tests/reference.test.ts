import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

test('reference and sample CSS use declared tokens', () => {
  const stylesheets = [
    { directory: '.build/reference', file: 'reference.css' },
    { directory: '.build/reference/samples', file: 'samples.css' },
  ];

  for (const { directory, file } of stylesheets) {
    const stylesheet = readFileSync(join(directory, file), 'utf8');
    const tokens = readFileSync(join(directory, 'tokens.css'), 'utf8');
    const declarations = `${tokens}\n${stylesheet}`.matchAll(/^\s*(--[\w-]+):/gm);
    const declared = new Set(Array.from(declarations, ([, name]) => name));
    const references = Array.from(stylesheet.matchAll(/\bvar\(\s*(--[\w-]+)/g), ([, name]) => name);
    const unresolved = [...new Set(references.filter((name) => !declared.has(name)))];
    assert.deepEqual(unresolved, [], file);
  }
});
