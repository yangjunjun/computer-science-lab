'use strict';

function makeQueue() {
  let front = null;
  let rear = null;
  return {
    isEmpty: () => front === null,
    enqueue(value) {
      const node = { value, next: null };
      if (rear === null) front = node;
      else rear.next = node;
      rear = node;
    },
    dequeue() {
      if (front === null) throw new RangeError('Empty queue');
      const value = front.value;
      front = front.next;
      if (front === null) rear = null;
      return value;
    },
  };
}

if (require.main === module) {
  const q = makeQueue();
  q.enqueue('first');
  q.enqueue('second');
  console.log(q.dequeue(), q.dequeue(), q.isEmpty());
}

module.exports = { makeQueue };
