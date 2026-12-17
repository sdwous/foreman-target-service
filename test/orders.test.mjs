import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createInventory } from '../src/inventory.mjs';
import { createOrderService } from '../src/orders.mjs';
import { defaultConfig } from '../src/config.mjs';

function setup() {
  const inventory = createInventory();
  return { inventory, orders: createOrderService({ inventory, config: defaultConfig }) };
}
test('placing an order reserves stock and totals with shipping', () => {
  const { inventory, orders } = setup();
  const order = orders.place({ email: 'a@example.com', items: [{ sku: 'SKU-100', qty: 2 }] });
  assert.equal(order.id, 'ORD-0001');
  assert.equal(order.subtotal, 25);
  assert.equal(order.shipping, 6);
  assert.equal(order.grandTotal, 33.75);
  assert.equal(inventory.get('SKU-100').stock, 38);
});
test('order rejects bad email and unknown sku', () => {
  const { orders } = setup();
  assert.throws(() => orders.place({ email: 'nope', items: [{ sku: 'SKU-100', qty: 1 }] }), /email/);
  assert.throws(() => orders.place({ email: 'a@example.com', items: [{ sku: 'NOPE', qty: 1 }] }), /not found/);
});
test('cancel restocks and is idempotent', () => {
  const { inventory, orders } = setup();
  const order = orders.place({ email: 'a@example.com', items: [{ sku: 'SKU-300', qty: 5 }] });
  assert.equal(inventory.get('SKU-300').stock, 115);
  assert.equal(orders.cancel(order.id).status, 'cancelled');
  assert.equal(inventory.get('SKU-300').stock, 120);
  assert.equal(orders.cancel(order.id).status, 'cancelled');
  assert.equal(inventory.get('SKU-300').stock, 120);
});
test('reserve rejects oversell', () => {
  const { inventory } = setup();
  assert.throws(() => inventory.reserve('SKU-400', 99), /insufficient stock/);
  assert.deepEqual(inventory.lowStock(5).map((p) => p.sku), ['SKU-400']);
});
