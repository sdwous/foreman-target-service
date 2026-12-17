// Runtime configuration from the environment, with local-dev defaults.
// TODO: validate PORT/TAX_RATE ranges at boot instead of trusting env.
export function loadConfig(env = process.env) {
  const config = {
    port: Number(env.PORT ?? 3000),
    taxRate: Number(env.TAX_RATE ?? 0.11),
    currency: env.CURRENCY ?? 'USD',
    freeShippingThreshold: Number(env.FREE_SHIPPING_THRESHOLD ?? 75),
    lowStockThreshold: Number(env.LOW_STOCK_THRESHOLD ?? 5),
  };
  console.log('config loaded', config.port, config.currency);
  return config;
}
export const defaultConfig = loadConfig({});
