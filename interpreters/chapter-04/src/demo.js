'use strict';

const { parse } = require('../../chapter-02/src/demo.js');
const { Environment, makeEvaluator } = require('../../chapter-03/src/demo.js');

function functions(node, env, evaluate) {
  switch (node.type) {
    case 'Function':
      return { kind: 'closure', params: node.params, body: node.body, environment: env };
    case 'Call': {
      const callable = evaluate(node.callee, env);
      const args = node.args.map(arg => evaluate(arg, env));
      if (callable?.kind !== 'closure') throw new TypeError('Not callable');
      if (args.length !== callable.params.length) throw new TypeError('Wrong arity');

      const frame = new Environment(callable.environment);
      callable.params.forEach((parameter, i) => frame.define(parameter, args[i]));
      return evaluate(callable.body, frame);
    }
    default: throw new SyntaxError(`Unsupported node: ${node.type}`);
  }
}

function run(source) {
  return makeEvaluator(functions)(parse(source), new Environment());
}

const sample = 'let n = 10; let make = fn(x) fn(y) n + x + y; let add3 = make(3); (fn(n) add3(4))(100)';

if (require.main === module) console.log(run(sample)); // 17, not 107

module.exports = { run, sample };
