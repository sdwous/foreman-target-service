import { handleQuote } from './index.mjs';
import { toErrorResponse } from './errors.mjs';

// Tiny route table for the HTTP layer (no framework dependency).
// TODO: pagination on /products and /orders; both return everything.
export function createRouter({ inventory, orders, config }) {
  return async function route(req) {
    const url = new URL(req.url, 'http://localhost');
    try {
      if (req.method === 'GET' && url.pathname === '/health') {
        return { status: 200, body: { ok: true, currency: config.currency } };
      }
      if (req.method === 'GET' && url.pathname === '/products') {
        return { status: 200, body: { products: inventory.list() } };
      }
      if (req.method === 'GET' && url.pathname.startsWith('/products/')) {
        return { status: 200, body: inventory.get(decodeURIComponent(url.pathname.slice(10))) };
      }
      if (req.method === 'POST' && url.pathname === '/quote') {
        return { status: 200, body: handleQuote(req.body?.items ?? []) };
      }
      if (req.method === 'POST' && url.pathname === '/orders') {
        return { status: 201, body: orders.place(req.body ?? {}) };
      }
      if (req.method === 'GET' && url.pathname.startsWith('/orders/')) {
        return { status: 200, body: orders.get(decodeURIComponent(url.pathname.slice(8))) };
      }
      console.log('no route', req.method, url.pathname);
      return { status: 404, body: { error: 'not_found', message: 'route not found' } };
    } catch (err) {
      return toErrorResponse(err);
    }
  };
}
