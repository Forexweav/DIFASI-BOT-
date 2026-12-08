const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
function permissions(botAdmin = true, senderAdmin = true) {
  const module = { exports: {} };
  const context = vm.createContext({ module, exports: module.exports, require(name) {
    if (name === './utils') return { isBotAdmin: async () => botAdmin, isSenderAdmin: async () => senderAdmin };
    throw new Error('Unexpected permission dependency: ' + name);
  }});
  vm.runInContext(fs.readFileSync(path.join(root, 'lib/permissions.js'), 'utf8'), context);
  return module.exports;
}
function input(overrides = {}) {
  return { sock: {}, jid: 'test-chat', sender: 'test-user', fromGroup: false, isOwner: false, isSudo: false, ...overrides };
}
test('all original command files are retained', () => {
  const actual = fs.readdirSync(path.join(root, 'commands')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)).sort();
  assert.deepEqual(actual, require('./original-command-names.json'));
  assert.equal(actual.length, 767);
});
test('fresh configuration grants no original owner identity', () => {
  const defaults = require('../defaults');
  assert.equal(defaults.ownerNumber, '');
});
test('fresh configuration grants no original sudo identities', () => {
  const defaults = require('../defaults');
  assert.deepEqual(defaults.sudoNumbers, []);
});
test('broadcast stays restricted to owner or sudo', async () => {
  const result = await permissions().checkPermission('broadcast', input());
  assert.equal(result.allowed, false);
  assert.equal(result.reason, 'sudo');
});
test('owner retains original broadcast permission', async () => {
  const result = await permissions().checkPermission('broadcast', input({ isOwner: true }));
  assert.equal(result.allowed, true);
});
test('kick remains group-only', async () => {
  const result = await permissions().checkPermission('kick', input());
  assert.equal(result.allowed, false);
  assert.equal(result.reason, 'group');
});
test('kick still requires the bot to be group admin', async () => {
  const result = await permissions(false, true).checkPermission('kick', input({ fromGroup: true }));
  assert.equal(result.allowed, false);
  assert.equal(result.reason, 'botadmin');
});
test('kick still requires sender admin permission', async () => {
  const result = await permissions(true, false).checkPermission('kick', input({ fromGroup: true }));
  assert.equal(result.allowed, false);
  assert.equal(result.reason, 'admin');
});
