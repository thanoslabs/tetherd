import test from 'node:test';
import assert from 'node:assert/strict';
import {weightedScore,LETTER_VALUES} from '../src/weighted-score.js';
test('first occurrence earns 100 and repeats earn letter value',()=>{
  assert.equal(weightedScore(['Jazz']).points,310);
  assert.equal(weightedScore(['Fox','Xylophone']).points,910);
});
test('normalizes punctuation and accents',()=>{
  assert.equal(weightedScore(['É-e!']).points,101);
});
test('all letters have values and full alphabet earns 2600',()=>{
  assert.equal(Object.keys(LETTER_VALUES).length,26);
  assert.equal(weightedScore(['abcdefghijklmnopqrstuvwxyz']).points,2600);
});
test('score is independent of answer order',()=>{
  assert.equal(weightedScore(['Jazz','Zebra']).points,weightedScore(['Zebra','Jazz']).points);
});
