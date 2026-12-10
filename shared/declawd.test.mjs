import test from 'node:test';
import assert from 'node:assert/strict';
import { declawdHost, githubHost } from './declawd.mjs';

test('declawd host detection is explicit and does not depend on kickflip flags', () => {
  assert.equal(declawdHost({}), false);
  assert.equal(declawdHost({ DECLAWD_KICKFLIP: '1' }), false);
  assert.equal(declawdHost({ DECLAWD: '1', DECLAWD_KICKFLIP: '1' }), true);
});

test('GitHub host follows GH_HOST for Enterprise boards', () => {
  assert.equal(githubHost({}), 'github.com');
  assert.equal(githubHost({ GH_HOST: 'github.rbx.com' }), 'github.rbx.com');
});
