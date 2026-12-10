import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeConfig, DEFAULT_CONFIG } from '../src/config.js';

test('normalizeConfig returns the defaults and an empty token with no argument', () => {
  assert.deepEqual(normalizeConfig(), { ...DEFAULT_CONFIG, auth_token: '' });
});

test('normalizeConfig trims the token and the sender name', () => {
  const config = normalizeConfig({ auth_token: ' abc ', sender_name: ' Home ' });
  assert.equal(config.auth_token, 'abc');
  assert.equal(config.sender_name, 'Home');
});

test('normalizeConfig falls back to the default sender name when blank', () => {
  assert.equal(normalizeConfig({ sender_name: '  ' }).sender_name, DEFAULT_CONFIG.sender_name);
});
