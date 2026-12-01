import test from 'node:test';
import assert from 'node:assert/strict';
import { compareSamples, population } from './app.mjs';

test('the seed repeats both draws and each draw is without replacement', () => {
  const data = compareSamples('gradient', 24, 28);
  const repeat = compareSamples('gradient', 24, 28);
  assert.deepEqual(data, repeat);
  assert.notDeepEqual(data.simple, compareSamples('gradient', 24, 29).simple);
  for (const sample of [data.simple, data.stratified]) assert.equal(new Set(sample.map(item => item.index)).size, 24);
});

test('each equally sized stratum contributes equally', () => {
  const data = compareSamples('cluster', 36, 13);
  for (let group = 0; group < 12; group++) {
    assert.equal(data.grid.filter(cell => cell.stratum === group).length, 12);
    assert.equal(data.stratified.filter(cell => cell.stratum === group).length, 3);
  }
});

test('census agrees with the known population for both methods', () => {
  const data = compareSamples('bands', 144, 99);
  assert.equal(data.simpleMean, data.populationMean);
  assert.equal(data.stratifiedMean, data.populationMean);
  assert.equal(population('bands').length, 144);
});

test('reject invalid controls instead of silently reducing the sample', () => {
  assert.throws(() => compareSamples('gradient', 20, 1), /multiple/);
  assert.throws(() => compareSamples('gradient', 12, 0), /Seed/);
  assert.throws(() => population('missing'), /pattern/);
});
