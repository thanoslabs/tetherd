import test from 'node:test';
import assert from 'node:assert/strict';
import {simulateWeighted} from '../src/weighted-puzzle.js';
test('weighted simulation is repeatable and scores completed chains',()=>{
 const rows=[{answers:['Fox']},{answers:['Xylophone']}];
 const a=simulateWeighted(rows,{trials:10,seed:42});
 assert.deepEqual(a,simulateWeighted(rows,{trials:10,seed:42}));
 assert.equal(a.completionRate,1);
 assert.equal(a.best.score,910);
});
test('dead ends are excluded',()=>assert.equal(simulateWeighted([{answers:['Fox']},{answers:['Bear']}],{trials:10}).best,null));
