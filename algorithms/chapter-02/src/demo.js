'use strict';

class MinHeap {
  #items = [];

  peek() { return this.#items[0]; }

  push(value) {
    if (!Number.isFinite(value)) throw new TypeError('Expected a finite number');
    const a = this.#items;
    let i = a.push(value) - 1;
    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      if (a[p] <= a[i]) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }

  pop() {
    const a = this.#items;
    if (a.length === 0) return undefined;
    const minimum = a[0];
    const last = a.pop();
    if (a.length === 0) return minimum;
    a[0] = last;
    let i = 0;
    while (2 * i + 1 < a.length) {
      let child = 2 * i + 1;
      if (child + 1 < a.length && a[child + 1] < a[child]) child += 1;
      if (a[i] <= a[child]) break;
      [a[i], a[child]] = [a[child], a[i]];
      i = child;
    }
    return minimum;
  }
}
module.exports = { MinHeap };
if (require.main === module) {
  const queue = new MinHeap();
  [12, 3, 5, 1].forEach(value => queue.push(value));
  console.log([queue.pop(), queue.pop(), queue.pop(), queue.pop()]);
}
