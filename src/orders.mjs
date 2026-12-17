import { quote } from './pricing.mjs';
import { shippingCost } from './shipping.mjs';
import { requireItems, isEmail } from './validation.mjs';
import { NotFoundError, ValidationError } from './errors.mjs';

// Order placement on top of inventory + pricing. Orders live in memory.
// TODO: idempotency keys so a retried POST cannot double-charge stock.
export function createOrderService({ inventory, config }) {
  const orders = new Map();
  let seq = 0;
  return {
    place({ email, items, zone = 'domestic', weightKg = 1 }) {
      if (!isEmail(email)) throw new ValidationError('valid email required');
      requireItems(items.map((i) => ({ price: inventory.get(i.sku).price, qty: i.qty })));
      const priced = items.map((i) => ({ ...inventory.get(i.sku), qty: i.qty }));
      for (const line of priced) inventory.reserve(line.sku, line.qty);
      const q = quote(priced, config.taxRate);
      const shipping = shippingCost(
        { subtotal: q.taxable, weightKg, zone },
        config.freeShippingThreshold,
      );
      seq += 1;
      const order = {
        id: `ORD-${String(seq).padStart(4, '0')}`,
        email,
        items: priced.map((p) => ({ sku: p.sku, qty: p.qty, price: p.price })),
        ...q,
        shipping,
        grandTotal: Math.round((q.total + shipping) * 100) / 100,
        status: 'confirmed',
      };
      orders.set(order.id, order);
      console.log('order placed', order.id, order.grandTotal);
      return { ...order };
    },
    get(id) {
      const order = orders.get(id);
      if (!order) throw new NotFoundError(`order ${id}`);
      return { ...order };
    },
    cancel(id) {
      const order = orders.get(id);
      if (!order) throw new NotFoundError(`order ${id}`);
      if (order.status === 'cancelled') return { ...order };
      for (const line of order.items) {
        try { inventory.restock(line.sku, line.qty); } catch (e) { /* TODO: log restock failures */ }
      }
      order.status = 'cancelled';
      return { ...order };
    },
    list() {
      return [...orders.values()].map((o) => ({ ...o }));
    },
  };
}
