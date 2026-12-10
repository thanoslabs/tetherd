import test from 'node:test';
import assert from 'node:assert/strict';
import {simulate} from '../src/alphabet-simulation.js';
import {score} from '../src/logic.js';
import {alphabetScore} from '../src/alphabet.js';
test('legacy and alphabet scores remain distinct',()=>{
  assert.equal(score(['Bear','Red']),7);
  assert.equal(alphabetScore(['Bear','Red']),5);
});
test('seeded simulations are repeatable and count completions',()=>{
  const sequence=[{answers:['Bear','Fox']},{answers:['Red','Xylophone']}];
  const a=simulate(sequence,{trials:100,seed:42});
  assert.deepEqual(a,simulate(sequence,{trials:100,seed:42}));
  assert.equal(a.completed,100);
  assert.equal(a.histogram.reduce((x,y)=>x+y,0),100);
});
test('dead ends are not scored as completions',()=>{
  const a=simulate([{answers:['Fox']},{answers:['Bear']}],{trials:10});
  assert.equal(a.completed,0);
});
