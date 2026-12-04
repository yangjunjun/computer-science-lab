'use strict';

function replicatedStore() {
  const log = [], leader = new Map(), follower = new Map();
  let applied = 0;
  return {
    write(key, value) {
      log.push([key, value]); leader.set(key, value); return log.length;
    },
    copy(max = log.length) {
      if (!Number.isSafeInteger(max) || max < 0) throw new RangeError('invalid prefix length');
      while (applied < Math.min(max, log.length)) {
        const [key, value] = log[applied++];
        follower.set(key, value);
      }
      return applied;
    },
    readLeader: key => leader.get(key),
    readFollower: key => follower.get(key)
  };
}
if (require.main === module) {
  const db = replicatedStore();
  db.write('name', 'old'); db.copy();
  db.write('name', 'new');
  console.log('leader/follower:', db.readLeader('name'), db.readFollower('name'));
  db.copy();
  console.log('after catch-up:', db.readFollower('name'));
}
module.exports = { replicatedStore };
