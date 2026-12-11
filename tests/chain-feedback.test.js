import test from 'node:test';
import assert from 'node:assert/strict';
import {continuationStatus,highlightLast} from '../src/chain-feedback.js';
const sequence=[{answers:['Fox','Cat','Dog']},{answers:['Xylophone','Tiger']},{answers:['Elephant']}];
test('valid answer can block all future chains',()=>assert.equal(continuationStatus(sequence,['','',''],0,'Dog'),'dead-end'));
test('matching next answer is not enough if later chain fails',()=>assert.equal(continuationStatus(sequence,['','',''],0,'Cat'),'dead-end'));
test('valid chain remains possible',()=>assert.equal(continuationStatus(sequence,['','',''],0,'Fox'),'possible'));
test('editing earlier answer can require changing later answers',()=>assert.equal(continuationStatus(sequence,['Cat','Tiger',''],0,'Fox'),'edit-later'));
test('highlight last alphabetic character, not punctuation',()=>assert.equal(highlightLast('Fox!',s=>s),'Fo<span class="handoff-letter">x</span>!'));
