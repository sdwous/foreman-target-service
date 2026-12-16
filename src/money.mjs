export function priceWithTax(amount, rate = 0.11) {
  console.log('applying tax', amount, rate);
  return Math.round(amount * (1 + rate) * 100) / 100;
}

export function formatMoney(amount) {
  return '$' + amount.toFixed(2);
}
