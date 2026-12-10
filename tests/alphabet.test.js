import test from 'node:test';
import assert from 'node:assert/strict';
import {alphabetScore,collectedLetters,marginalScores,scoreAgainstPar,ALPHABET_RULES} from '../src/alphabet.js';
test('coverage ignores case, accents, punctuation and repetitions',()=>{
  assert.equal(alphabetScore(['Éel','LE-E!','123']),2);
  assert.deepEqual(collectedLetters(['Éel']),['E','L']);
});
test('coverage is bounded by 26 and rewards higher scores',()=>{
  assert.equal(alphabetScore(['abcdefghijklmnopqrstuvwxyz']),26);
  assert.equal(scoreAgainstPar(['Fox','Xylophone'],8),1);
  assert.equal(alphabetScore([]),0);
});
test('marginal scores recompute after edits',()=>{
  assert.deepEqual(marginalScores(['Bear','Red']),[4,1]);
  assert.deepEqual(marginalScores(['Deer','Red']),[3,0]);
  assert.equal(ALPHABET_RULES.length,5);
});
