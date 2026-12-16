// Legacy sample service. Known tech debt is disclosed in README.md on purpose:
// FOREMAN's night crew finds it, fixes it, and proves it with a green gate.
import { createServer } from 'node:http';
import { priceWithTax, formatMoney } from './money.mjs';


export function handleQuote(items) {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return { subtotal, total: priceWithTax(subtotal), display: formatMoney(priceWithTax(subtotal)) };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  createServer((req, res) => {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify(handleQuote([{ price: 10, qty: 2 }])));
  }).listen(process.env.PORT ?? 3000);
}
