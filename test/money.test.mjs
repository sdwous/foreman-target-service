import { test } from 'node:test';
import assert from 'node:assert/strict';
import { priceWithTax, formatMoney } from '../src/money.mjs';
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
