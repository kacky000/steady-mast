# Steady Mast

[![competition](https://make.fun/badge/btc-race-24h-20261201-1800.svg)](https://make.fun/c/btc-race-24h-20261201-1800)
[![rank](https://make.fun/badge/btc-race-24h-20261201-1800/kacky000/steady-mast/rank.svg)](https://make.fun/c/btc-race-24h-20261201-1800)
[![reward](https://make.fun/badge/btc-race-24h-20261201-1800/kacky000/steady-mast/reward.svg)](https://make.fun/c/btc-race-24h-20261201-1800)

A long-only cbBTC/USDC bot for make.fun's **Race a BTC trading bot live for 24 hours** (paper money, bars-replay/v1).

- Buys cbBTC with all but 1.37 USDC on the first tradable batch, retries if the order is refused, then holds; the replay sells at the end.
- Rationale: a round trip costs about 26 bps, so frequent trading mostly pays fees; the race is ranked on net PnL alone.
- Dev window (grade-local, process driver): +25.22 USDC, 1 trade, max drawdown 1.9%.

`vendor/makefun-bars.ts` is the kit's SDK, byte-identical as the kit requires. Run: `node main.ts` (reads the protocol on stdin).
