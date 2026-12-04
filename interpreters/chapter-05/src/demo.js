'use strict';

const { parse } = require('../../chapter-02/src/demo.js');
const { Environment, operation, asNumber } = require('../../chapter-03/src/demo.js');

function compile(program) {
  const code = [];
  function emit(op, argument) { code.push({ op, argument }); }

  function compileExpr(node) {
    switch (node.type) {
      case 'Number': return emit('PUSH', node.value);
      case 'Name': return emit('LOAD', node.name);
      case 'Negate':
        compileExpr(node.operand);
        return emit('NEGATE');
      case 'Binary':
        compileExpr(node.left);
        compileExpr(node.right);
        return emit('BINARY', node.op);
      default: throw new SyntaxError(`Not in arithmetic bytecode subset: ${node.type}`);
    }
  }

  for (const declaration of program.declarations) {
    compileExpr(declaration.value);
    emit('DEFINE', declaration.name);
  }
  compileExpr(program.result);
  emit('RETURN');
  return code;
}

function execute(code) {
  const stack = [];
  const variables = new Environment();
  const pop = () => {
    if (stack.length === 0) throw new Error('Stack underflow');
    return stack.pop();
  };

  for (let pc = 0; pc < code.length; pc++) {
    const { op, argument } = code[pc];
    switch (op) {
      case 'PUSH': stack.push(asNumber(argument)); break;
      case 'LOAD': stack.push(variables.read(argument)); break;
      case 'DEFINE': variables.define(argument, pop()); break;
      case 'NEGATE': stack.push(-asNumber(pop())); break;
      case 'BINARY': {
        const right = pop();
        const left = pop();
        stack.push(operation(argument, left, right));
        break;
      }
      case 'RETURN':
        if (stack.length !== 1) throw new Error('RETURN expects exactly one result');
        return pop();
      default: throw new Error(`Unknown opcode: ${op}`);
    }
  }

  throw new Error('Missing RETURN');
}

if (require.main === module) {
  const code = compile(parse('let x = 8; (x - 2) * 3'));
  console.table(code);
  console.log(execute(code)); // 18
}

module.exports = { compile, execute };
