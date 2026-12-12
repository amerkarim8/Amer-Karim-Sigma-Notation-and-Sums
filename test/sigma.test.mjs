import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const S = require('../lib.js');
const near = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} != ${b}`);

test('the first ten whole numbers add to 55', () => {
  const r = S.arithmetic(1, 1, 10);
  assert.equal(r.sum, 55);
  assert.equal(r.last, 10);
  assert.equal(r.check, 55);
});

test('an arithmetic series with a negative difference', () => {
  const r = S.arithmetic(20, -2, 5);
  assert.equal(r.last, 12);
  assert.equal(r.sum, 80);
  assert.equal(r.check, 80);
});

test('a geometric series doubles', () => {
  const r = S.geometric(1, 2, 10);
  assert.equal(r.last, 512);
  assert.equal(r.sum, 1023);
  near(r.check, 1023);
  assert.equal(r.ratioIsOne, false);
});

test('a ratio of one is handled without dividing by zero', () => {
  const r = S.geometric(3, 1, 5);
  assert.equal(r.sum, 15);
  assert.equal(r.last, 3);
  assert.equal(r.ratioIsOne, true);
  near(r.check, 15);
});

test('a halving series approaches two', () => {
  const r = S.geometric(1, 0.5, 20);
  assert.ok(r.sum < 2);
  near(S.infiniteGeometric(1, 0.5).sum, 2);
});

test('an infinite sum refuses a ratio that does not settle', () => {
  assert.throws(() => S.infiniteGeometric(1, 1), /أصغر من واحد/);
  assert.throws(() => S.infiniteGeometric(1, -2), /أصغر من واحد/);
});

test('the three standard sums agree with adding the terms', () => {
  const r = S.standardSums(10);
  assert.equal(r.sumK, 55);
  assert.equal(r.sumK2, 385);
  assert.equal(r.sumK3, 3025);
  assert.equal(r.diffK, 0);
  assert.equal(r.diffK2, 0);
  assert.equal(r.diffK3, 0);
});

test('the standard sums hold for a larger n', () => {
  const r = S.standardSums(100);
  assert.equal(r.sumK, 5050);
  assert.equal(r.sumK2, 338350);
  assert.equal(r.sumK3, 25502500);
  assert.ok(r.diffK2 < 1e-6);
});

test('a count that is not a positive whole number is refused', () => {
  assert.throws(() => S.arithmetic(1, 1, 0), /عدد الحدود لازم يكون عدد صحيح أكبر من صفر/);
  assert.throws(() => S.arithmetic(1, 1, 2.5), /عدد الحدود لازم يكون عدد صحيح/);
  assert.throws(() => S.geometric(1, 2, -3), /عدد الحدود لازم يكون عدد صحيح/);
  assert.throws(() => S.standardSums(0), /عدد الحدود لازم يكون/);
  assert.throws(() => S.arithmetic('1', 1, 5), /قيمة غير صالحة/);
});

test('the library loads in a bare context with no module', () => {
  const src = readFileSync(new URL('../lib.js', import.meta.url), 'utf8');
  const sandbox = { self: {} };
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(src, sandbox);
  assert.equal(typeof sandbox.Sigma.arithmetic, 'function');
  assert.equal(sandbox.Sigma.arithmetic(1, 1, 10).sum, 55);
});

test('no id appears twice on the page', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const seen = new Set();
  for (const id of ids) {
    assert.ok(!seen.has(id), `duplicate id ${id}`);
    seen.add(id);
  }
});

test('the page loads the same library and does not add the terms itself', () => {
  const page = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(page, /<script src="lib\.js\?v=\d+[a-z]?"><\/script>/);
  assert.match(page, /Sigma\.arithmetic/);
  assert.match(page, /Sigma\.geometric/);
  assert.match(page, /Sigma\.standardSums/);
  assert.doesNotMatch(page, /Math\.pow/);
});
