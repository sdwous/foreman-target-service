import { NotFoundError, ValidationError } from './errors.mjs';

// In-memory product catalogue + stock. A real deployment would back this
// with a database; TODO: persistence and concurrent-reservation locking.
const seed = [
  { sku: 'SKU-100', name: 'Notebook', price: 12.5, stock: 40 },
  { sku: 'SKU-200', name: 'Desk lamp', price: 34.0, stock: 8 },
  { sku: 'SKU-300', name: 'USB-C cable', price: 9.99, stock: 120 },
  { sku: 'SKU-400', name: 'Monitor stand', price: 59.0, stock: 3 },
];

export function createInventory(products = seed) {
  const bySku = new Map(products.map((p) => [p.sku, { ...p }]));
  return {
    list() {
      console.log('inventory list', bySku.size);
      return [...bySku.values()].map((p) => ({ ...p }));
    },
    get(sku) {
      const product = bySku.get(sku);
      if (!product) throw new NotFoundError(`product ${sku}`);
      return { ...product };
    },
    reserve(sku, qty) {
      const product = bySku.get(sku);
      if (!product) throw new NotFoundError(`product ${sku}`);
      if (!Number.isInteger(qty) || qty <= 0) throw new ValidationError('qty must be a positive integer');
      if (product.stock < qty) throw new ValidationError(`insufficient stock for ${sku}`);
      product.stock -= qty;
      console.log('reserved', sku, qty, product.stock);
      return { ...product };
    },
    restock(sku, qty) {
      const product = bySku.get(sku);
      if (!product) throw new NotFoundError(`product ${sku}`);
      product.stock += qty;
      return { ...product };
    },
    lowStock(threshold = 5) {
      return [...bySku.values()].filter((p) => p.stock <= threshold).map((p) => ({ ...p }));
    },
  };
}
