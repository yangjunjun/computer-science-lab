'use strict';

// AST constructors for a tiny expression language, not a JavaScript parser.
const literal = value => ({ kind: 'literal', value });
const name = binding => ({ kind: 'name', binding });
const lambda = (parameter, body) => ({ kind: 'lambda', parameter, body });
const call = (callee, argument) => ({ kind: 'call', callee, argument });
const add = (left, right) => ({ kind: 'add', left, right });

function lookup(env, binding) {
  for (let frame = env; frame !== null; frame = frame.parent) {
    if (Object.hasOwn(frame.bindings, binding)) return frame.bindings[binding];
  }
  throw new ReferenceError('Unbound name: ' + binding);
}

function createMachine(program) {
  const control = [program];
  const stash = [];
  let nextFrameId = 1;
  let env = { id: 0, bindings: Object.create(null), parent: null };

  // Report display values, so snapshots don't expose mutable machine internals.
  function snapshot() {
    const environment = [];
    for (let frame = env; frame !== null; frame = frame.parent) {
      environment.push({ id: frame.id, names: Object.keys(frame.bindings) });
    }
    return {
      control: [...control].reverse().map(item => item.kind),
      stash: stash.map(value =>
        value?.kind === 'closure' ? 'closure@' + value.env.id : value),
      environment,
    };
  }

  function step() {
    if (control.length === 0) return null;
    const item = control.pop();
    switch (item.kind) {
      case 'literal':
        stash.push(item.value);
        break;
      case 'name':
        stash.push(lookup(env, item.binding));
        break;
      case 'lambda':
        stash.push({ ...item, kind: 'closure', env });
        break;
      case 'add':
        control.push({ kind: 'sum' }, item.right, item.left);
        break;
      case 'sum': {
        const right = stash.pop();
        const left = stash.pop();
        stash.push(left + right);
        break;
      }
      case 'call':
        control.push({ kind: 'apply' }, item.argument, item.callee);
        break;
      case 'apply': {
        const argument = stash.pop();
        const closure = stash.pop();
        if (closure?.kind !== 'closure') throw new TypeError('Expected a closure');
        control.push({ kind: 'restore', env }, closure.body);
        env = {
          id: nextFrameId++,
          bindings: { [closure.parameter]: argument },
          parent: closure.env, // Lexical scope: never use the caller's frame here.
        };
        break;
      }
      case 'restore':
        env = item.env;
        break;
      default:
        throw new TypeError('Unknown instruction: ' + item.kind);
    }
    return { executed: item.kind, ...snapshot() };
  }

  function result() {
    if (control.length !== 0) throw new Error('Machine has not halted');
    return stash[0];
  }

  return { step, snapshot, result };
}

// const makeAdder = x => y => x + y;
// const add10 = makeAdder(10);
const closureProgram = call(
  lambda('add10', call(lambda('x', call(name('add10'), literal(5))), literal(99))),
  call(lambda('x', lambda('y', add(name('x'), name('y')))), literal(10)),
);

if (require.main === module) {
  const machine = createMachine(closureProgram);
  for (let trace = machine.step(); trace !== null; trace = machine.step()) {
    console.log(JSON.stringify(trace));
  }
  console.log('result:', machine.result());
}

module.exports = { literal, name, lambda, call, add, createMachine, closureProgram };
