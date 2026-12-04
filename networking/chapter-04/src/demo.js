'use strict';

function ipv4(text) {
  const parts = text.split('.');
  if (parts.length !== 4 || parts.some(part => !/^(0|[1-9][0-9]{0,2})$/.test(part) || Number(part) > 255)) {
    throw new RangeError('invalid IPv4 address');
  }
  return parts.reduce((word, part) => word * 256 + Number(part), 0);
}

function makeRouter(entries) {
  const table = entries.map(({ cidr, nextHop }) => {
    const match = /^([^/]+)\/(0|[1-9][0-9]?)$/.exec(cidr);
    if (!match || Number(match[2]) > 32) throw new RangeError('invalid prefix');
    const length = Number(match[2]);
    const size = 2 ** (32 - length);
    const network = ipv4(match[1]);
    if (network % size !== 0) throw new RangeError('prefix has nonzero host bits');
    return { cidr, nextHop, length, size, network };
  }).sort((a, b) => b.length - a.length);

  return destination => {
    const addr = ipv4(destination);
    const route = table.find(entry => Math.floor(addr / entry.size) * entry.size === entry.network);
    return route ? { cidr: route.cidr, nextHop: route.nextHop } : null;
  };
}

if (require.main === module) {
  const lookup = makeRouter([
    { cidr: '0.0.0.0/0', nextHop: 'default' },
    { cidr: '192.0.2.0/24', nextHop: 'lab' },
    { cidr: '192.0.2.128/25', nextHop: 'lab-west' },
  ]);
  console.log(lookup('192.0.2.201'), lookup('192.0.2.8'), lookup('203.0.113.1'));
}

module.exports = { ipv4, makeRouter };
