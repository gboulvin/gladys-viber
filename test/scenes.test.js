import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { SCENE_ACTIONS } from '../src/scenes.js';
import { ACTIONS } from '../src/actions.js';
import { normalizeConfig } from '../src/config.js';

const manifest = JSON.parse(
  await readFile(new URL('../gladys-assistant-integration.json', import.meta.url), 'utf8'),
);
const config = normalizeConfig({ auth_token: 'tok', sender_name: 'Home' });
const okFetch = (body) => async () => ({ ok: true, status: 200, json: async () => body });

test('send_message sends through Viber and returns only declared outputs', async () => {
  const gladys = createFakeGladys();
  const outputs = await SCENE_ACTIONS.send_message(gladys, {
    fields: { receiver: 'user1', text: 'Door open' },
    config,
    fetchImpl: okFetch({ status: 0, message_token: 7 }),
  });
  assert.deepEqual(outputs, { sent: true, message_token: '7' });
  const declared = manifest.scene_actions
    .find((a) => a.key === 'send_message')
    .outputs.map((o) => o.key);
  for (const key of Object.keys(outputs)) assert.ok(declared.includes(key));
});

test('send_message fails (throws) when Viber refuses, and through the fake Gladys ack', async () => {
  const gladys = createFakeGladys();
  gladys.onSceneAction('send_message', (fields) =>
    SCENE_ACTIONS.send_message(gladys, {
      fields,
      config,
      fetchImpl: okFetch({ status: 5, status_message: 'notSubscribed' }),
    }),
  );
  const ack = await gladys.fake.sceneAction('send_message', { receiver: 'u', text: 'hi' });
  assert.equal(ack.success, false);
});

test('test_connection reports the bot in the four languages', async () => {
  const message = await ACTIONS.test_connection(createFakeGladys(), {
    config,
    fetchImpl: okFetch({ status: 0, name: 'Home bot', subscribers_count: 2 }),
  });
  for (const lang of ['en', 'fr', 'de', 'es']) {
    assert.match(message[lang], /Home bot/);
  }
});

test('test_connection fails without a token', async () => {
  await assert.rejects(
    ACTIONS.test_connection(createFakeGladys(), { config: normalizeConfig() }),
    /token/,
  );
});
