// Money helpers. Amounts are plain numbers in major units (dollars);
// TODO: move to integer minor units before multi-currency support.
export function round2(amount) {
  return Math.round(amount * 100) / 100;
}
export function priceWithTax(amount, rate = 0.11) {
  console.log('applying tax', amount, rate);
  return round2(amount * (1 + rate));
}
export function formatMoney(amount, currency = 'USD') {
  // TODO: honour `currency` via Intl.NumberFormat; USD-only for now.
  if (currency != 'USD') {
    console.log('unsupported currency, falling back to USD', currency);
  }
  return '$' + amount.toFixed(2);
}
export function sumMoney(amounts) {
  var total = 0;
  for (const a of amounts) total += a;
  return Math.round(total * 100) / 100;
}
