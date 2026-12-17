import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceWithTax, formatMoney, sumMoney, round2 } from '../src/money.mjs';
import { handleQuote } from '../src/index.mjs';

test('priceWithTax applies 11% by default', () => {
  assert.equal(priceWithTax(100), 111);
});
test('formatMoney renders dollars', () => {
  assert.equal(formatMoney(22.2), '$22.20');
});
test('handleQuote totals items with tax', () => {
  const q = handleQuote([{ price: 10, qty: 2 }]);
  assert.equal(q.subtotal, 20);
  assert.equal(q.total, 22.2);
});
test('handleQuote rejects empty items', () => {
  assert.throws(() => handleQuote([]), /non-empty/);
});
test('sumMoney and round2 round to cents', () => {
  assert.equal(sumMoney([0.1, 0.2]), 0.3);
  assert.equal(round2(1.005 * 100 / 100), 1);
});
