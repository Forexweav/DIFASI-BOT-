const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const initializeState = require('../bootstrap-state');

function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'difasi-state-'));
  fs.mkdirSync(path.join(dir, '.state-templates'));
  fs.writeFileSync(path.join(dir, '.state-templates', 'dmsudo.json'), '[]');
  return dir;
}

test('a fresh install starts with no imported sudo users', () => {
  const dir = fixture();
  try {
    initializeState(dir);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'data', 'dmsudo.json'), 'utf8')), []);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('startup never overwrites existing operator state', () => {
  const dir = fixture();
  try {
    fs.mkdirSync(path.join(dir, 'data'));
    fs.writeFileSync(path.join(dir, 'data', 'dmsudo.json'), '["configured-user"]');
    initializeState(dir);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(dir, 'data', 'dmsudo.json'), 'utf8')), ['configured-user']);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});