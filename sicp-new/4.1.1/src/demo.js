'use strict';

const ast = {
  literal: value => ({ type: 'literal', value }),
  name: id => ({ type: 'name', id }),
  lambda: (params, body) => ({ type: 'lambda', params, body }),
  call: (callee, ...args) => ({ type: 'call', callee, args }),
  conditional: (test, yes, no) => ({ type: 'conditional', test, yes, no }),
};

const frame = (entries = [], parent = null) => ({ bindings: new Map(entries), parent });
const primitive = fn => ({ kind: 'primitive', fn });

function lookup(id, env) {
  for (let current = env; current; current = current.parent) {
    if (current.bindings.has(id)) return current.bindings.get(id);
  }
  throw new ReferenceError(`Unbound name: ${id}`);
}

function evaluate(node, env, emit = () => {}) {
  switch (node.type) {
    case 'literal':
      return node.value;
    case 'name':
      emit(`lookup ${node.id}`);
      return lookup(node.id, env);
    case 'lambda':
      return { kind: 'closure', params: node.params, body: node.body, env };
    case 'conditional': {
      const test = evaluate(node.test, env, emit);
      if (typeof test !== 'boolean') throw new TypeError('This lab expects a boolean condition');
      emit(test ? 'choose then' : 'choose else');
      return evaluate(test ? node.yes : node.no, env, emit);
    }
    case 'call': {
      const fun = evaluate(node.callee, env, emit);
      const args = node.args.map(arg => evaluate(arg, env, emit));
      return apply(fun, args, emit);
    }
    default:
      throw new SyntaxError(`Unknown component: ${node.type}`);
  }
}

function apply(fun, args, emit) {
  if (fun?.kind === 'primitive') {
    emit('apply primitive');
    return fun.fn(...args);
  }
  if (fun?.kind !== 'closure') throw new TypeError('Not a function in this lab');
  if (args.length !== fun.params.length) throw new TypeError('Wrong number of arguments');
  emit(`apply closure: ${fun.params.join(', ')}`);
  const callFrame = frame(fun.params.map((param, i) => [param, args[i]]), fun.env);
  return evaluate(fun.body, callFrame, emit);
}

function runDemo(selectMissing = false, emit = () => {}) {
  const { literal, name, lambda, call, conditional } = ast;
  const global = frame([['+', primitive((a, b) => a + b)], ['x', 10]]);
  global.bindings.set('f', evaluate(lambda(['y'], call(name('+'), name('x'), name('y'))), global, emit));
  global.bindings.set('run', evaluate(lambda(['x'], conditional(
    literal(selectMissing), call(name('f'), name('missing')), call(name('f'), literal(2)),
  )), global, emit));
  return evaluate(call(name('run'), literal(99)), global, emit);
}

if (require.main === module) {
  const result = runDemo(false, console.log);
  console.log('Result:', result);
}

module.exports = { ast, frame, evaluate, runDemo };
