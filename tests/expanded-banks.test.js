import test from 'node:test';
import assert from 'node:assert/strict';
import {questions} from '../src/questions.js';
import {validate} from '../src/logic.js';
test('expanded banks accept established variants',()=>{
  for(const [id,answer] of [[2,'Arctic Fox'],[2,'Blue-ringed Octopus'],[10,'Emperor Penguin'],[6,'Alto Saxophone'],[6,'Tenor Saxophone'],[6,'Electric Guitar'],[6,'Bass Clarinet']]){
    assert.equal(validate(questions.find(q=>q.id===id),answer,'').error,undefined,answer);
  }
});
