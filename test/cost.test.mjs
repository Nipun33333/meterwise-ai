import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { compare, estimate } from '../src/cost.mjs';
const load = { modelId: 'mistral-large-4-0', inputTokens: 10e6, outputTokens: 2e6 };
const routeModelId = 'mistral-small-2603';
const close = (observed, expected) => assert.ok(Math.abs(observed - expected) < 1e-9,
  observed + ' != ' + expected);
test('standard monthly and annual estimate', () => {
  const result = estimate(load);
  close(result.monthlyUsd, 11.20);
  close(result.yearlyUsd, 134.40);
});
test('40% cache hits affect only input', () => close(estimate({...load, cacheFraction: .4}).monthlyUsd, 8.68));
test('full switch to a cheaper model', () => close(compare({...load, routeModelId, routeFraction: 1}).scenario.monthlyUsd, 2.70));
test('40% routing without caching', () => close(compare({...load, routeModelId, routeFraction: .4}).scenario.monthlyUsd, 7.80));
test('combined cache and routing do not double count', () => {
  const r = compare({...load, cacheFraction: .4, routeModelId, routeFraction: .4});
  close(r.scenario.monthlyUsd, 6.288);
  close(r.monthlyDeltaUsd, 4.912);
});
test('zero workload has no percentage baseline', () => assert.equal(compare({...load, inputTokens: 0, outputTokens: 0}).deltaPercent, null));
test('rejects negative, fractional and unsafe token counts', () => {
  for (const inputTokens of [-1, 0.2, Infinity, 2**53, '2']) assert.throws(() => estimate({...load, inputTokens}), RangeError);
});
test('rejects invalid fractions and unknown model IDs', () => {
  for (const cacheFraction of [-.1, 1.1, NaN, '0.5']) assert.throws(() => estimate({...load, cacheFraction}), RangeError);
  assert.throws(() => compare({...load, routeModelId, routeFraction: 1.1}), RangeError);
  assert.throws(() => estimate({...load, modelId: 'toString'}), RangeError);
});
test('missing cache price cannot create a fictitious free input rate', () => {
  assert.throws(() => estimate({...load, modelId: routeModelId, cacheFraction: .4}), /No verified/);
});
test('CLI prints the combined scenario and fails on invalid input', () => {
  const run = (...args) => spawnSync(process.execPath, ['src/estimate.mjs', ...args], {encoding:'utf-8'});
  const ok = run(load.modelId, '10000000', '2000000', '.4', routeModelId, '.4');
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(JSON.parse(ok.stdout).scenario.monthlyUsd, 6.288);
  assert.equal(run(load.modelId, '-10', '2000000').status, 1);
});
