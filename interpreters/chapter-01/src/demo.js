'use strict';

const keywords = new Set(['let', 'fn']);
const punctuation = new Set('+-*/=();,');
const digit = ch => ch !== undefined && /^[0-9]$/.test(ch);
const letter = ch => ch !== undefined && /^[A-Za-z_]$/.test(ch);

function scan(source) {
  const tokens = [];
  let cursor = 0;
  while (cursor < source.length) {
    const start = cursor;
    const first = source[cursor++];
    if (/\s/.test(first)) continue;

    let kind = first;
    let value;
    if (digit(first)) {
      while (digit(source[cursor])) cursor++;
      // A decimal point belongs to a number only when digits follow it.
      if (source[cursor] === '.' && digit(source[cursor + 1])) {
        cursor++;
        while (digit(source[cursor])) cursor++;
      }
      kind = 'number';
      value = Number(source.slice(start, cursor));
      if (!Number.isFinite(value)) throw new SyntaxError(`Number out of range at offset ${start}`);
    } else if (letter(first)) {
      while (letter(source[cursor]) || digit(source[cursor])) cursor++;
      const word = source.slice(start, cursor);
      kind = keywords.has(word) ? word : 'name';
      value = word;
    } else if (!punctuation.has(first)) {
      throw new SyntaxError(`Unexpected ${JSON.stringify(first)} at offset ${start}`);
    }

    tokens.push({ kind, lexeme: source.slice(start, cursor), value, start, end: cursor });
  }
  tokens.push({ kind: 'EOF', lexeme: '', start: cursor, end: cursor });
  return tokens;
}

if (require.main === module) console.table(scan('let net = revenue - 2.5;'));

module.exports = { scan };
