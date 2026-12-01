// Steady Mast: a long-only cbBTC bot for make.fun's 24-hour BTC race.
//
// The race ranks net PnL on 24 unseen hours, and a full-size round trip costs about 26 bps, so
// trading in and out mostly pays fees. This bot takes one position and keeps it:
//   - On the first batch it can trade on (after any warm-up), it buys cbBTC with nearly all of its
//     cash, keeping a small reserve so the order never fails on insufficient_cash.
//   - Then it holds to the end; the replay sells the position at the close of the window.
// Slippage is capped generously (200 bps) so a wide bar does not leave it in cash all day; if the
// market still refuses the order, the next batch's fills show no position and it simply tries again.
// Local grade on the dev window (grade-local, process driver): +25.22 USDC, 1 trade, max DD 1.9%.

import { runBars, type BuyInput } from './vendor/makefun-bars.ts';

const SYMBOL = 'CBBTC';
const RESERVE_QUOTE_UNITS = 1_370_000n; // 1.37 USDC kept back
const MAX_SLIPPAGE_BPS = 200;

let bought = false;

await runBars({
  onBatch(state) {
    if (state.warmingUp || state.close(SYMBOL) === null) return [];
    // Retry until a position actually exists: a refused order leaves cash untouched.
    if (bought && state.cash < 2n * RESERVE_QUOTE_UNITS + BigInt(state.hello.fees.min_notional_quote_units)) return [];
    const spend = state.cash - RESERVE_QUOTE_UNITS;
    if (spend < BigInt(state.hello.fees.min_notional_quote_units)) return [];
    bought = true;
    const order: BuyInput = { side: 'buy', symbol: SYMBOL, notional_quote_units: spend, max_slippage_bps: MAX_SLIPPAGE_BPS };
    return [order];
  },
});
