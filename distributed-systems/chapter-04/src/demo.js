'use strict';

function election(members) {
  const voters = new Set(members), terms = new Map();
  if (!voters.size) throw new RangeError('membership cannot be empty');
  function vote(term, voter, candidate) {
    if (!Number.isSafeInteger(term) || term < 1 || !voters.has(voter) || !voters.has(candidate)) return false;
    if (!terms.has(term)) terms.set(term, new Map());
    const ledger = terms.get(term);
    if (ledger.has(voter) && ledger.get(voter) !== candidate) return false;
    ledger.set(voter, candidate);
    return true;
  }
  function winner(term) {
    const counts = new Map();
    for (const candidate of terms.get(term)?.values() ?? []) {
      const count = (counts.get(candidate) ?? 0) + 1;
      if (count > voters.size / 2) return candidate;
      counts.set(candidate, count);
    }
    return null;
  }
  return { vote, winner };
}
if (require.main === module) {
  const e = election(['a', 'b', 'c', 'd', 'e']);
  for (const v of ['a', 'b']) e.vote(1, v, 'a');
  console.log('two votes:', e.winner(1));
  e.vote(1, 'c', 'a');
  console.log('three votes:', e.winner(1));
}
module.exports = { election };
