import test from 'node:test';
import assert from 'node:assert/strict';
import {scorePreview} from '../src/score-preview.js';
test('draft score counts new and repeated letters',()=>assert.equal(scorePreview(['Fox',''],1,'Xylophone').delta,610));
test('editing replaces rather than appends',()=>assert.equal(scorePreview(['Jazz'],0,'A').delta,-210));
