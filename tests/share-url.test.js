import test from 'node:test';
import assert from 'node:assert/strict';
import {shareUrl} from '../src/share-url.js';
test('friendly domain by default',()=>assert.equal(shareUrl('play/2026-12-11'),'https://tetherd.thanoslabs.org/play/2026-12-11'));
test('empty preferred base falls back to Pages',()=>assert.equal(shareUrl('/tutorial',''),'https://thanoslabs.github.io/tetherd/tutorial'));
test('custom base strips trailing slash',()=>assert.equal(shareUrl('/play','https://example.org/'),'https://example.org/play'));
