import test from 'node:test';
import assert from 'node:assert/strict';
import {weightedBeam} from '../src/weighted-solver.js';
import {weightedScore} from '../src/weighted-score.js';
test('wide beam finds optimal small chain',()=>{
 const rows=[{answers:['Fox','Bear']},{answers:['Xylophone','Red']}];
 const result=weightedBeam(rows);
 assert.equal(result.score,Math.max(weightedScore(['Fox','Xylophone']).points,weightedScore(['Bear','Red']).points));
 assert.equal(result.optimal,true);
});
test('rejects disconnected and repeated answers',()=>{
 assert.equal(weightedBeam([{answers:['Fox']},{answers:['Bear']}]),null);
 assert.equal(weightedBeam([{answers:['Anna']},{answers:['Anna']}]),null);
});
