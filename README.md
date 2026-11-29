# Investor-Mastermind

Investment dashboard. It finds stocks before the market sees their change.

**Live site:** https://stevenwsharp-ctrl.github.io/Investor-Mastermind/

## Thesis

Stock prices show the rate of change (ROC) of new spend and capex.
But the price moves when people **recognize** that ROC, not when the ROC starts.

The dashboard compares two values for each name:

- **Real ROC** — the measured rate of change in spend and capex.
- **Recognized ROC** — how much the market sees that change now.

A large gap between the two values is the signal. Real ROC that is high with low recognition is a possible long. Recognition that is high with real ROC that falls is a possible short.

## Features

- **Home page** — the front page for all trackers. Shows the newest calls from the top-earning finance Substacks (Michael Burry, Citrini Research, Doomberg), where they agree, and links to each tracker. Edit `voices.js` to update the calls.
- **Market summaries** — Daily, Week, Month, Quarter, and Annual.
- **Top 5 longs and Top 5 shorts** — at the top of the Daily view.
- **Evidence links** — each pick links to its sources.
- **Human recognition layer** — real ROC versus recognized ROC.
- **Spiderweb intelligence** — connects data from many sources into one score.

## Related trackers

This is the fourth page in the Mastermind Investor set:

- SOXX-Sniper — SOXL and semiconductor tracker
- LETF-Sniper — US leveraged and inverse ETF scanner
- Hyperdash-Cohort-Tracker — markets where profitable and losing cohorts disagree

## Use

Open the live site in a browser. You do not need to install software.

To run it on your computer:

```
git clone https://github.com/stevenwsharp-ctrl/Investor-Mastermind.git
cd Investor-Mastermind
open index.html
```

## Files

| File | Function |
|------|----------|
| `index.html` | All of the dashboard (HTML, CSS, and JavaScript) |
| `voices.js` | Big Voices data for the home page (calls, themes, prices) |
| `README.md` | This file |

## Why use Hyperdash

- **See the smart money.** Hyperdash sorts Hyperliquid traders into cohorts by all-time profit and size. You see what the most profitable and the least profitable traders hold now.
- **Follow any wallet.** See open positions, entry prices, leverage and liquidation prices.
- **Check a signal at the source.** The Cohort Sniper tracker in this set uses Hyperdash data. Open Hyperdash to look at the same cohorts and wallets.
- **One place for many markets.** Crypto, stocks, indices, commodities and FX that trade on Hyperliquid.

**[Join Hyperdash](https://hyperdash.com/join/shaaarrrp)**

_Referral link: the owner of this repo can get a reward when you join._

## Disclaimer

This dashboard is for research and education only. It is not financial advice. Do your own research before you trade.
