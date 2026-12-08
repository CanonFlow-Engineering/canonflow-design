import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decodeTheme, systemTheme } from '../src/theme.js';

test('decodes the three saved theme choices', () => {
  assert.deepEqual(decodeTheme('system'), systemTheme);
  assert.deepEqual(decodeTheme('light'), { kind: 'light' });
  assert.deepEqual(decodeTheme('dark'), { kind: 'dark' });
});

test('rejects unknown values from storage and controls', () => {
  assert.equal(decodeTheme(null), undefined);
  assert.equal(decodeTheme('invalid'), undefined);
  assert.equal(decodeTheme({ kind: 'light' }), undefined);
});
