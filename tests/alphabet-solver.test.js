import test from 'node:test';
import assert from 'node:assert/strict';
import {maximizeCoverage} from '../src/alphabet-solver.js';
const q=(...answers)=>({answers});
test('finds maximum rather than first valid chain',()=>{
  const result=maximizeCoverage([q('Bear','Fox'),q('Red','Xylophone')]);
  assert.deepEqual(result.answers,['Fox','Xylophone']);
  assert.equal(result.score,9);
});
test('rejects disconnected and repeated answers',()=>{
  assert.equal(maximizeCoverage([q('Fox'),q('Bear')]),null);
  assert.equal(maximizeCoverage([q('Anna'),q('ANNA')]),null);
});
