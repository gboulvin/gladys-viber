import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sendTextMessage, getAccountInfo, ViberError, MAX_TEXT_LENGTH } from '../src/viber.js';

// A fake fetch recording the calls and answering with `body`.
function fakeFetch(body, { ok = true, status = 200 } = {}) {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, init, body: JSON.parse(init.body) });
    return { ok, status, json: async () => body };
  };
  impl.calls = calls;
  return impl;
}

const message = { token: 'secret-token', receiver: 'user1', text: 'Hello', senderName: 'Gladys' };

test('sendTextMessage posts the message with the token header and returns the message token', async () => {
  const fetchImpl = fakeFetch({ status: 0, status_message: 'ok', message_token: 42 });
  assert.equal(await sendTextMessage(message, fetchImpl), '42');
  const [call] = fetchImpl.calls;
  assert.equal(call.url, 'https://chatapi.viber.com/pa/send_message');
  assert.equal(call.init.headers['X-Viber-Auth-Token'], 'secret-token');
  assert.deepEqual(call.body, {
    receiver: 'user1',
    min_api_version: 1,
    sender: { name: 'Gladys' },
    type: 'text',
    text: 'Hello',
  });
});

test('sendTextMessage truncates an over-long text', async () => {
  const fetchImpl = fakeFetch({ status: 0 });
  await sendTextMessage({ ...message, text: 'x'.repeat(MAX_TEXT_LENGTH + 10) }, fetchImpl);
  assert.equal(fetchImpl.calls[0].body.text.length, MAX_TEXT_LENGTH);
});

test('sendTextMessage rejects missing token, receiver or text without calling Viber', async () => {
  const fetchImpl = fakeFetch({ status: 0 });
  for (const bad of [{ token: '' }, { receiver: ' ' }, { text: '' }]) {
    await assert.rejects(sendTextMessage({ ...message, ...bad }, fetchImpl), ViberError);
  }
  assert.equal(fetchImpl.calls.length, 0);
});

test('a Viber failure status raises an error that never leaks the token', async () => {
  const fetchImpl = fakeFetch({ status: 2, status_message: 'invalidAuthToken' });
  await assert.rejects(sendTextMessage(message, fetchImpl), (err) => {
    assert.ok(err instanceof ViberError);
    assert.equal(err.status, 2);
    assert.match(err.message, /invalidAuthToken/);
    assert.ok(!err.message.includes('secret-token'));
    return true;
  });
});

test('HTTP errors, network errors and garbage answers raise a ViberError', async () => {
  await assert.rejects(
    sendTextMessage(message, fakeFetch({}, { ok: false, status: 500 })),
    ViberError,
  );
  await assert.rejects(sendTextMessage(message, fakeFetch({ nope: true })), ViberError);
  const down = async () => {
    throw new TypeError('fetch failed');
  };
  await assert.rejects(sendTextMessage(message, down), /unreachable/);
});

test('getAccountInfo returns the bot name and subscribers', async () => {
  const fetchImpl = fakeFetch({ status: 0, name: 'Home bot', subscribers_count: 3 });
  assert.deepEqual(await getAccountInfo({ token: 't' }, fetchImpl), {
    name: 'Home bot',
    subscribers: 3,
  });
  assert.equal(fetchImpl.calls[0].url, 'https://chatapi.viber.com/pa/get_account_info');
});
