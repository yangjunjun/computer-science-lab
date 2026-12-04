'use strict';

function stream(head, tailThunk) {
  let thunk = tailThunk;
  let tail;
  return {
    head,
    tail() {
      if (thunk !== null) {
        tail = thunk();
        thunk = null;
      }
      return tail;
    },
  };
}

function integersFrom(first) {
  return stream(first, () => integersFrom(first + 1));
}

function mapStream(fn, xs) {
  return xs === null ? null : stream(fn(xs.head), () => mapStream(fn, xs.tail()));
}

function filterStream(predicate, xs) {
  while (xs !== null && !predicate(xs.head)) xs = xs.tail();
  return xs === null ? null : stream(xs.head, () => filterStream(predicate, xs.tail()));
}

function take(xs, count) {
  if (!Number.isSafeInteger(count) || count < 0) throw new RangeError('Invalid count');
  const result = [];
  while (xs !== null && result.length < count) {
    result.push(xs.head);
    if (result.length < count) xs = xs.tail();
  }
  return result;
}

if (require.main === module) {
  const evens = filterStream(x => x % 2 === 0, integersFrom(1));
  console.log(take(mapStream(x => x * x, evens), 5));
}

module.exports = { stream, integersFrom, mapStream, filterStream, take };
