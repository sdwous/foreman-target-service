import { test } from 'node:test';
import assert from 'node:assert/strict';
import { quote, discountRate } from '../src/pricing.mjs';
import { shippingCost, deliveryEstimateDays } from '../src/shipping.mjs';

test('discount tiers', () => {
  assert.equal(discountRate(10), 0);
  assert.equal(discountRate(50), 0.05);
  assert.equal(discountRate(100), 0.1);
  assert.equal(discountRate(250), 0.15);
});
test('quote applies discount then tax', () => {
  const q = quote([{ price: 100, qty: 1 }]);
  assert.deepEqual(q, { subtotal: 100, discount: 10, taxable: 90, tax: 9.9, total: 99.9 });
});
test('shipping is free over threshold, banded below', () => {
  assert.equal(shippingCost({ subtotal: 80 }), 0);
  assert.equal(shippingCost({ subtotal: 10, weightKg: 1 }), 6);
  assert.equal(shippingCost({ subtotal: 10, weightKg: 3, zone: 'international' }), 33);
});
test('delivery estimates by zone', () => {
  assert.equal(deliveryEstimateDays(), 2);
  assert.equal(deliveryEstimateDays('international'), 10);
});
