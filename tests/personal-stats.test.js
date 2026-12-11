import test from 'node:test';
import assert from 'node:assert/strict';
import {summarize} from '../src/personal-stats.js';
test('streak includes yesterday and scores only compare weighted versions',()=>{
 const records=[{date:'2026-12-10',version:4,completed:true,par:300,best:{score:310,answers:['Jazz']}},{date:'2026-12-09',version:3,completed:true,best:{score:3,answers:['Jazz']}}];
 const s=summarize(records,'2026-12-11');
 assert.equal(s.streak,2);assert.equal(s.average,310);assert.equal(s.averagePar,10);assert.equal(s.played,2);
});
