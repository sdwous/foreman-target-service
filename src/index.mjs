// foreman-target-service: a small commerce-ish sample service (catalogue,
// quotes, orders, shipping) maintained overnight by FOREMAN. Known tech
// debt is disclosed in README.md on purpose so the night crew has real,
// bounded work: leftover console.log lines, a documented-but-missing
// lint script, TODOs, duplicated rounding, and weak error handling.
import { createServer } from 'node:http';
import { priceWithTax, formatMoney } from './money.mjs';
import { loadConfig } from './config.mjs';
import { createInventory } from './inventory.mjs';
import { createOrderService } from './orders.mjs';
import { createRouter } from './routes.mjs';
import { requireItems } from './validation.mjs';

console.log('booting target service (legacy debug log)');

export function handleQuote(items) {
  requireItems(items);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  console.log('quote subtotal', subtotal);
  return { subtotal, total: priceWithTax(subtotal), display: formatMoney(priceWithTax(subtotal)) };
}

export function createApp(env = process.env) {
  const config = loadConfig(env);
  const inventory = createInventory();
  const orders = createOrderService({ inventory, config });
  const route = createRouter({ inventory, orders, config });
  return { config, inventory, orders, route };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { config, route } = createApp();
  createServer(async (req, res) => {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    let body = null;
    try { body = raw ? JSON.parse(raw) : null; } catch { body = null; }
    const { status, body: out } = await route({ method: req.method, url: req.url, body });
    res.writeHead(status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(out));
  }).listen(config.port);
}
