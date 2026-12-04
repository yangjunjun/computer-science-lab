'use strict';

const { parse } = require('../../chapter-02/src/demo.js');

class Environment {
  constructor(parent = null) {
    this.parent = parent;
    this.cells = new Map();
  }

  define(name, value) {
    if (this.cells.has(name)) throw new SyntaxError(`Duplicate binding: ${name}`);
    this.cells.set(name, value);
  }

  read(name) {
    if (this.cells.has(name)) return this.cells.get(name);
    if (this.parent) return this.parent.read(name);
    throw new ReferenceError(`Unknown name: ${name}`);
  }
}

const asNumber = value => {
  if (typeof value !== 'number') throw new TypeError('Expected number');
  return value;
};

function operation(op, a, b) {
  a = asNumber(a);
  b = asNumber(b);
  switch (op) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/':
      if (b === 0) throw new RangeError('Division by zero');
      return a / b;
    default: throw new Error(`Unknown operation: ${op}`);
  }
}

function makeEvaluator(extension = () => { throw new SyntaxError('Functions introduced in Chapter 4'); }) {
  function evaluate(node, env) {
    switch (node.type) {
      case 'Number': return node.value;
      case 'Name': return env.read(node.name);
      case 'Negate': return -asNumber(evaluate(node.operand, env));
      case 'Binary': return operation(node.op, evaluate(node.left, env), evaluate(node.right, env));
      case 'Program':
        for (const declaration of node.declarations) {
          env.define(declaration.name, evaluate(declaration.value, env));
        }
        return evaluate(node.result, env);
      default: return extension(node, env, evaluate);
    }
  }
  return evaluate;
}

function run(source) {
  return makeEvaluator()(parse(source), new Environment());
}

if (require.main === module) console.log(run('let price = 8; let count = 3; price * count - 2'));

module.exports = { Environment, operation, asNumber, makeEvaluator, run };
