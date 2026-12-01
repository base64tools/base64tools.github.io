const test = require('node:test');
const assert = require('node:assert/strict');
const core = require('./core.js');
test('Base64 known vector and empty input', () => {
  assert.equal(core.encode('hello'), 'aGVsbG8=');
  assert.equal(core.decode('aGVsbG8='), 'hello');
  assert.equal(core.decode(''), '');
});
test('Unicode round trip', () => {
  const text = '\u0928\u092e\u0938\u094d\u0924\u0947 \ud83d\udc4b';
  assert.equal(core.decode(core.encode(text)), text);
});
test('ASCII and Latin-1', () => {
  assert.equal(core.decode('SGVsbG8=', 'ascii'), 'Hello');
  assert.equal(core.decode('6Q==', 'latin1'), '\u00e9');
  assert.equal(core.encode('\u00e9', 'latin1'), '6Q==');
  assert.throws(() => core.encode('\u00e9', 'ascii'));
  assert.throws(() => core.decode('6Q==', 'ascii'));
});
test('Whitespace, URL-safe and unpadded Base64', () => {
  assert.equal(core.decode(' aGVs\nbG8= '), 'hello');
  assert.equal(core.decode('aGVsbG8'), 'hello');
  assert.equal(core.decode('_w==','latin1'), '\u00ff');
});
test('Invalid Base64 and invalid UTF-8 fail', () => {
  for (const value of ['a','!!!!','abc===','YQ=','6Q==']) assert.throws(() => core.decode(value));
});
test('Explicit timestamp units including zero and negative', () => {
  assert.equal(core.timestamp('0','seconds'), '1970-01-01T00:00:00.000Z');
  assert.equal(core.timestamp('-1000','ms'), '1969-12-31T23:59:59.000Z');
  assert.equal(core.timestamp('1735689600','seconds'), '2025-01-01T00:00:00.000Z');
  for (const value of ['','12abc','Infinity','999999999999999999']) assert.throws(() => core.timestamp(value,'seconds'));
});
test('UUID quantity is bounded', () => {
  assert.equal(core.count('100'),100);
  for (const value of ['0','101','1.5','abc','']) assert.throws(() => core.count(value));
});
