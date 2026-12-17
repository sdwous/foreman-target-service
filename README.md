# foreman-target-service

A small commerce sample service (catalogue, quotes, orders, shipping)
maintained overnight by
[FOREMAN — Night Crew for Code Quality](https://github.com/sdwous/foreman-night-crew).
Plain Node.js ESM, no runtime dependencies, in-memory state.

## Run

```bash
npm start          # HTTP API on $PORT (default 3000)
npm run test       # node --test suite in test/
npm run lint       # documented, but not wired up yet (see debt below)
```

Endpoints: `GET /health`, `GET /products`, `GET /products/:sku`,
`POST /quote`, `POST /orders`, `GET /orders/:id`.

## Layout

- `src/index.mjs` — HTTP server + `handleQuote`, app wiring
- `src/routes.mjs` — route table, error mapping
- `src/orders.mjs` — order placement/cancel on inventory + pricing
- `src/inventory.mjs` — in-memory catalogue and stock reservation
- `src/pricing.mjs` / `src/shipping.mjs` / `src/money.mjs` — quote math
- `src/validation.mjs` / `src/errors.mjs` / `src/config.mjs` / `src/logger.mjs`

## Known tech debt (disclosed on purpose)

This repo is the honest target for the Night Shift hackathon entry. It
ships with real, disclosed debt so the night crew has bounded work.
Tests on `main` are green; the debt is maintainability, not breakage:

- Leftover `console.log` debug lines across `src/` (a structured
  `src/logger.mjs` exists but older modules do not use it yet).
- README documents `npm run lint`, but `package.json` does not define
  that script yet (docs drift).
- TODOs: integer minor units for money, `Intl.NumberFormat` currency
  handling, pagination on list endpoints, order idempotency keys,
  persistence/locking for inventory, config range validation.
- Duplicated rounding logic (`round2` re-implemented in
  `src/pricing.mjs`; ad-hoc `Math.round(... * 100) / 100` in
  `src/money.mjs`, `src/shipping.mjs`, `src/orders.mjs`).
- Weak error handling: bare `Error` throws, a swallowed restock failure
  in order cancel, `parseQuantity` leaking `NaN`, loose `==` comparisons
  and `var` declarations left from the legacy code.
- SonarQube issues are tracked on the project page once configured;
  fixes arrive as `foreman/<fingerprint>` pull requests and only merge
  when the SonarQube quality gate passes. Auto-merge is off.

MIT licensed.
