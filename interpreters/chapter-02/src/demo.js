'use strict';

const { scan } = require('../../chapter-01/src/demo.js');

const binaryPrecedence = new Map([['+', 1], ['-', 1], ['*', 2], ['/', 2]]);

function parse(source) {
  const tokens = scan(source);
  let cursor = 0;
  const peek = () => tokens[cursor];

  function accept(kind) {
    if (peek().kind === kind) return tokens[cursor++];
    return null;
  }

  function expect(kind) {
    const token = accept(kind);
    if (token) return token;
    throw new SyntaxError(`Expected ${kind}, got ${peek().kind} at offset ${peek().start}`);
  }

  function list(close, item) {
    const items = [];
    if (!accept(close)) {
      do { items.push(item()); } while (accept(','));
      expect(close);
    }
    return items;
  }

  function primary() {
    const number = accept('number');
    if (number) return { type: 'Number', value: number.value };
    const name = accept('name');
    if (name) return { type: 'Name', name: name.value };
    if (accept('(')) {
      const expression = expr(1);
      expect(')');
      return expression;
    }
    if (accept('fn')) {
      expect('(');
      const params = list(')', () => expect('name').value);
      if (new Set(params).size !== params.length) throw new SyntaxError('Duplicate parameter');
      return { type: 'Function', params, body: expr(1) };
    }
    throw new SyntaxError(`Expected expression at offset ${peek().start}`);
  }

  function unary() {
    if (accept('-')) return { type: 'Negate', operand: unary() };
    let node = primary();
    while (accept('(')) {
      node = { type: 'Call', callee: node, args: list(')', () => expr(1)) };
    }
    return node;
  }

  function expr(min) {
    let left = unary();
    while ((binaryPrecedence.get(peek().kind) ?? 0) >= min) {
      const op = tokens[cursor++].kind;
      const right = expr(binaryPrecedence.get(op) + 1);
      left = { type: 'Binary', op, left, right };
    }
    return left;
  }

  const declarations = [];
  while (accept('let')) {
    const name = expect('name').value;
    expect('=');
    declarations.push({ name, value: expr(1) });
    expect(';');
  }
  const result = expr(1);
  expect('EOF');
  return { type: 'Program', declarations, result };
}

if (require.main === module) console.dir(parse('let x = 2; x + 3 * (4 - 1)'), { depth: null });

module.exports = { parse };
