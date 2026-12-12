import test from 'node:test';
import assert from 'node:assert/strict';
import {varietyAllowed} from '../src/weighted-puzzle.js';
const rows=['nature','nature','music','geography','science'].map((category,i)=>({id:i+1,category,difficulty:1}));
test('balanced categories pass',()=>assert.equal(varietyAllowed(rows,[]),true));
test('recent overlap is limited',()=>assert.equal(varietyAllowed(rows,[[1,2,3,4,9]]),false));
test('category concentration is rejected',()=>assert.equal(varietyAllowed(rows.map(q=>({...q,category:'nature'})),[]),false));
