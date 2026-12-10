import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateWidgetContent } from '@gladysassistant/integration-sdk';
import { createFakeGladys } from '@gladysassistant/integration-sdk/testing';
import { BOT_STATUS_WIDGET, WIDGETS, refreshWidgets } from '../src/widgets.js';
import { normalizeConfig } from '../src/config.js';

const gladys = createFakeGladys();
const widget = WIDGETS[BOT_STATUS_WIDGET];
const okFetch = async () => ({
  ok: true,
  status: 200,
  json: async () => ({ status: 0, name: 'Home bot', subscribers_count: 4 }),
});
const failingFetch = async () => {
  throw new TypeError('fetch failed');
};
const get = (config, fetchImpl) => widget.get(gladys, { config, fetchImpl });
const items = (content) => content.components[0].items;

test('connected content shows the bot name and subscribers, and is valid', async () => {
  const content = await get(normalizeConfig({ auth_token: 'tok' }), okFetch);
  assert.deepEqual(validateWidgetContent(content), []);
  const values = items(content).map((i) => i.value);
  assert.ok(values.includes('Home bot'));
  assert.ok(values.includes('4'));
});

test('without a token the widget says it is not configured, without calling Viber', async () => {
  const content = await get(normalizeConfig(), failingFetch);
  assert.deepEqual(validateWidgetContent(content), []);
  assert.equal(items(content)[0].value.en, 'Not configured');
});

test('an unreachable Viber shows a danger status instead of throwing', async () => {
  const content = await get(normalizeConfig({ auth_token: 'tok' }), failingFetch);
  assert.deepEqual(validateWidgetContent(content), []);
  assert.equal(items(content)[0].value.en, 'Unreachable');
});

test('refreshWidgets nudges every widget', () => {
  const fake = createFakeGladys();
  refreshWidgets(fake);
  assert.deepEqual(
    fake.fake.widgetRefreshes.map((r) => r.key ?? r),
    Object.keys(WIDGETS),
  );
});
