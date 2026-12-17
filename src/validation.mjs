import { ValidationError } from './errors.mjs';

// Input validation for quote/order payloads.
// TODO: share one schema between HTTP layer and order service.
export function requireItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new ValidationError('items must be a non-empty array');
  }
  for (const item of items) {
    if (!item || typeof item.price !== 'number' || !(item.price >= 0)) {
      throw new ValidationError('each item needs a non-negative numeric price');
    }
    if (!Number.isInteger(item.qty) || item.qty <= 0) {
      throw new ValidationError('each item needs a positive integer qty');
    }
  }
  return items;
}
export function parseQuantity(raw) {
  // Legacy behaviour: unparsable input becomes NaN and callers must cope.
  // TODO: throw ValidationError here instead of leaking NaN downstream.
  const n = parseInt(raw, 10);
  console.log('parseQuantity', raw, n);
  return n;
}
export function isEmail(value) {
  return typeof value === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
}
