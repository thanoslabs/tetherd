import test from 'node:test';
import assert from 'node:assert/strict';
import {answerReportUrl} from '../src/answer-report.js';
test('report includes only prompt, answer and date',()=>{const u=new URL(answerReportUrl({id:2,prompt:'Name an animal'},'A & B','2026-12-12'));assert.equal(u.hostname,'github.com');assert.equal(u.searchParams.get('title'),'Missing answer: A & B');assert.match(u.searchParams.get('body'),/Question ID: 2/);});
