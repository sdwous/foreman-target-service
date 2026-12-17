import { priceWithTax } from './money.mjs';

// Quote pricing: subtotal, percentage discount tiers, tax.
// NOTE: rounding is re-implemented here instead of importing round2
// from money.mjs (duplication debt, disclosed in README).
function round2(amount) {
  return Math.round(amount * 100) / 100;
}
export function discountRate(subtotal) {
  // TODO: move tiers to config; hardcoded thresholds for now.
  if (subtotal >= 200) return 0.15;
  if (subtotal >= 100) return 0.1;
  if (subtotal >= 50) return 0.05;
  return 0;
}
export function quote(items, taxRate = 0.11) {
  const subtotal = round2(items.reduce((sum, i) => sum + i.price * i.qty, 0));
  const discount = round2(subtotal * discountRate(subtotal));
  const taxable = round2(subtotal - discount);
  const total = priceWithTax(taxable, taxRate);
  console.log('quote', subtotal, discount, total);
  return { subtotal, discount, taxable, tax: round2(total - taxable), total };
}
