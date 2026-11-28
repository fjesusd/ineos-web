import test from 'node:test';
import assert from 'node:assert/strict';
import { shouldShowHeroOverlay } from './heroTiming';

test('shouldShowHeroOverlay returns false when duration is invalid or zero', () => {
  assert.equal(shouldShowHeroOverlay(0, 0), false);
  assert.equal(shouldShowHeroOverlay(10, Number.NaN), false);
  assert.equal(shouldShowHeroOverlay(5, Number.POSITIVE_INFINITY), false);
});

test('shouldShowHeroOverlay hides overlay before the last 5 seconds', () => {
  assert.equal(shouldShowHeroOverlay(0, 28.7), false);
  assert.equal(shouldShowHeroOverlay(23.69, 28.7), false);
});

test('shouldShowHeroOverlay shows overlay during the last 5 seconds', () => {
  assert.equal(shouldShowHeroOverlay(23.7, 28.7), true);
  assert.equal(shouldShowHeroOverlay(26.5, 28.7), true);
  assert.equal(shouldShowHeroOverlay(28.7, 28.7), true);
});

test('shouldShowHeroOverlay handles videos shorter than 5 seconds', () => {
  assert.equal(shouldShowHeroOverlay(0, 4.0), true);
  assert.equal(shouldShowHeroOverlay(2.5, 4.0), true);
});
