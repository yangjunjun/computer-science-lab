'use strict';

function selectIntervals(intervals) {
  for (const { start, end } of intervals) {
    if (!Number.isFinite(start) || !Number.isFinite(end) || start >= end) {
      throw new RangeError('Expected finite start < end');
    }
  }
  const ordered = [...intervals].sort((a, b) => a.end - b.end || a.start - b.start);
  const selected = [];
  let nextStart = -Infinity;
  for (const interval of ordered) {
    if (interval.start < nextStart) continue;
    selected.push(interval);
    nextStart = interval.end;
  }
  return selected;
}
module.exports = { selectIntervals };
if (require.main === module) {
  const slots = [{ start: 0, end: 8 }, { start: 1, end: 3 }, { start: 3, end: 5 }];
  console.log(selectIntervals(slots));
}
