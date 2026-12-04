'use strict';

const BROADCAST = '*';

function makeSwitch(ports) {
  if (ports.length < 2 || new Set(ports).size !== ports.length) throw new RangeError('need distinct ports');
  const portSet = new Set(ports);
  const forwarding = new Map();

  function receive(ingress, { source, destination }) {
    if (!portSet.has(ingress) || typeof source !== 'string' || !source || source === BROADCAST ||
        typeof destination !== 'string' || !destination) throw new RangeError('invalid frame');
    forwarding.set(source, ingress);
    if (destination === BROADCAST || !forwarding.has(destination)) {
      return [...portSet].filter(port => port !== ingress);
    }
    const egress = forwarding.get(destination);
    return egress === ingress ? [] : [egress];
  }

  return { receive, learned: () => new Map(forwarding) };
}

if (require.main === module) {
  const sw = makeSwitch([1, 2, 3]);
  console.log('A → B, unknown:', sw.receive(1, { source: 'A', destination: 'B' }));
  console.log('B → A, known:', sw.receive(2, { source: 'B', destination: 'A' }));
  console.log('A → B, known:', sw.receive(1, { source: 'A', destination: 'B' }));
}

module.exports = { makeSwitch, BROADCAST };
