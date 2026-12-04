'use strict';

function clock() {
  let time = 0;
  return {
    now: () => time,
    local: () => ++time,
    send: () => ++time,
    receive: remote => (time = Math.max(time, remote) + 1)
  };
}
if (require.main === module) {
  const a = clock(), b = clock();
  a.local();
  const message = a.send();
  console.log({ sent: message, received: b.receive(message), later: b.local() });
}
module.exports = { clock };
