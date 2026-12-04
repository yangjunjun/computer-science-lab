'use strict';

function makeFileSystem() {
  const directory = new Map();
  const inodes = new Map();
  const openFiles = new Map();
  let nextInode = 1;
  let nextFd = 3;

  function inodeFor(path) {
    if (!directory.has(path)) throw new Error('No such name: ' + path);
    return inodes.get(directory.get(path));
  }
  function handleFor(fd) {
    if (!openFiles.has(fd)) throw new Error('Invalid file descriptor');
    return openFiles.get(fd);
  }
  function collect(inode) {
    if (inode.links === 0 && inode.opens === 0) inodes.delete(inode.id);
  }
  return {
    create(path, content) {
      if (directory.has(path)) throw new Error('Name exists');
      const id = nextInode++;
      inodes.set(id, { id, data: Buffer.from(content, 'utf8'), links: 1, opens: 0 });
      directory.set(path, id);
      return id;
    },
    link(from, to) {
      if (directory.has(to)) throw new Error('Name exists');
      const inode = inodeFor(from);
      inode.links++;
      directory.set(to, inode.id);
    },
    unlink(path) {
      const inode = inodeFor(path);
      directory.delete(path);
      inode.links--;
      collect(inode);
    },
    open(path) {
      const inode = inodeFor(path);
      inode.opens++;
      const fd = nextFd++;
      openFiles.set(fd, { inode, offset: 0 });
      return fd;
    },
    read(fd, count) {
      if (!Number.isSafeInteger(count) || count < 0) throw new RangeError('invalid byte count');
      const handle = handleFor(fd);
      const part = handle.inode.data.subarray(handle.offset, handle.offset + count);
      handle.offset += part.length;
      return Buffer.from(part);
    },
    close(fd) {
      const { inode } = handleFor(fd);
      openFiles.delete(fd);
      inode.opens--;
      collect(inode);
    },
    stat(path) {
      const { id, links, data } = inodeFor(path);
      return { id, links, length: data.length };
    },
    hasInode: id => inodes.has(id),
  };
}

if (require.main === module) {
  const fs = makeFileSystem();
  const id = fs.create('report', 'HELLO');
  fs.link('report', 'backup');
  const fd = fs.open('report');
  fs.unlink('report');
  fs.unlink('backup');
  console.log('read after both unlinks:', fs.read(fd, 10).toString());
  console.log('inode while open:', fs.hasInode(id));
  fs.close(fd);
  console.log('inode after close:', fs.hasInode(id));
}

module.exports = { makeFileSystem };
