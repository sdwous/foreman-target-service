// Shipping estimate by weight/zone with a free-shipping threshold.
// TODO: real carrier rates; these bands are placeholders from launch.
export function shippingCost({ subtotal, weightKg = 1, zone = 'domestic' }, freeThreshold = 75) {
  if (subtotal >= freeThreshold) {
    console.log('free shipping', subtotal);
    return 0;
  }
  var base = zone == 'international' ? 24 : 6;
  const perKg = zone == 'international' ? 4.5 : 1.25;
  const cost = base + Math.max(0, weightKg - 1) * perKg;
  return Math.round(cost * 100) / 100;
}
export function deliveryEstimateDays(zone = 'domestic') {
  return zone === 'international' ? 10 : zone === 'regional' ? 4 : 2;
}
