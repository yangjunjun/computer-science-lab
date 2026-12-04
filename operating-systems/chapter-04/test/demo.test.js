'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { makeFileSystem } = require('../src/demo');

test('hard links share an inode; an open handle survives unlinking both names', () => {
  const fs = makeFileSystem();
  const id = fs.create('file', 'hello');
  fs.link('file', 'alias');
  assert.deepEqual(fs.stat('alias'), { id, links: 2, length: 5 });
  const fd = fs.open('file');
  fs.unlink('file');
  fs.unlink('alias');
  assert.throws(() => fs.open('file'), /No such name/);
  assert.equal(fs.read(fd, 6).toString(), 'hello');
  assert.equal(fs.hasInode(id), true);
  fs.close(fd);
  assert.equal(fs.hasInode(id), false);
});

test('separate opens have independent offsets and read counts are bytes', () => {
  const fs = makeFileSystem();
  fs.create('file', '你A');
  const a = fs.open('file');
  const b = fs.open('file');
  assert.equal(fs.read(a, 3).toString(), '你');
  assert.equal(fs.read(a, 5).toString(), 'A');
  assert.equal(fs.read(a, 1).length, 0);
  assert.equal(fs.read(b, 4).toString(), '你A');
});
