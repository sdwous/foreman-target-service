import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/index.mjs';
import { isEmail, parseQuantity } from '../src/validation.mjs';
import { toErrorResponse, NotFoundError } from '../src/errors.mjs';

test('health, products and quote routes', async () => {
  const { route } = createApp({});
  assert.equal((await route({ method: 'GET', url: '/health' })).status, 200);
  const products = await route({ method: 'GET', url: '/products' });
  assert.equal(products.body.products.length, 4);
  const quote = await route({ method: 'POST', url: '/quote', body: { items: [{ price: 10, qty: 2 }] } });
  assert.equal(quote.body.total, 22.2);
});
test('unknown route and product are 404, bad order is 400', async () => {
  const { route } = createApp({});
  assert.equal((await route({ method: 'GET', url: '/nope' })).status, 404);
  assert.equal((await route({ method: 'GET', url: '/products/NOPE' })).status, 404);
  const bad = await route({ method: 'POST', url: '/orders', body: { email: 'x', items: [] } });
  assert.equal(bad.status, 400);
});
test('validation and error mapping helpers', () => {
  assert.equal(isEmail('a@example.com'), true);
  assert.equal(isEmail('a@'), false);
  assert.equal(parseQuantity('3'), 3);
  assert.equal(toErrorResponse(new NotFoundError('order X')).status, 404);
  assert.equal(toErrorResponse(new Error('boom')).status, 500);
});
