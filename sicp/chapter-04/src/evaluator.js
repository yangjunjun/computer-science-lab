'use strict';

const ast = {
  literal: value => ({ tag: 'literal', value }),
  name: name => ({ tag: 'name', name }),
  lambda: (parameters, body) => ({ tag: 'lambda', parameters, body }),
  call: (callee, ...args) => ({ tag: 'call', callee, args }),
  conditional: (test, consequent, alternate) => ({
    tag: 'conditional', test, consequent, alternate,
  }),
};

class Environment {
  constructor(parent = null, bindings = []) {
    this.parent = parent;
    this.bindings = new Map(bindings);
  }
  lookup(name) {
    if (this.bindings.has(name)) return this.bindings.get(name);
    if (this.parent !== null) return this.parent.lookup(name);
    throw new ReferenceError(`Unbound name: ${name}`);
  }
}

const primitive = invoke => ({ tag: 'primitive', invoke });
const globalEnvironment = () => new Environment(null, [
  ['+', primitive((a, b) => a + b)],
  ['*', primitive((a, b) => a * b)],
]);

function evaluate(node, env) {
  switch (node.tag) {
    case 'literal': return node.value;
    case 'name': return env.lookup(node.name);
    case 'lambda': return { tag: 'closure', parameters: node.parameters, body: node.body, env };
    case 'conditional': {
      const test = evaluate(node.test, env);
      if (typeof test !== 'boolean') throw new TypeError('Expected a boolean condition');
      return evaluate(test ? node.consequent : node.alternate, env);
    }
    case 'call': {
      const fn = evaluate(node.callee, env);
      const args = node.args.map(arg => evaluate(arg, env));
      return apply(fn, args);
    }
    default: throw new SyntaxError(`Unsupported node: ${node.tag}`);
  }
}

function apply(fn, args) {
  if (fn?.tag === 'primitive') return fn.invoke(...args);
  if (fn?.tag !== 'closure') throw new TypeError('Expected a function');
  if (args.length !== fn.parameters.length) throw new TypeError('Wrong arity');
  const frame = new Environment(fn.env, fn.parameters.map((name, i) => [name, args[i]]));
  return evaluate(fn.body, frame);
}

if (require.main === module) {
  const { name, lambda, call, literal } = ast;
  const makeAdder = lambda(['x'], lambda(['y'], call(name('+'), name('x'), name('y'))));
  const program = call(call(makeAdder, literal(10)), literal(7));
  console.log(evaluate(program, globalEnvironment())); // 17
}

module.exports = { ast, Environment, globalEnvironment, evaluate, apply };
