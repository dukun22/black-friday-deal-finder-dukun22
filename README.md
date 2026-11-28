[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/dukun22/black-friday-deal-finder-dukun22/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/dukun22/black-friday-deal-finder-dukun22/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

# DealHound — Black Friday 2026 Deal Finder

A static deal-finder site of **36 real Black Friday and Cyber Monday deals**, found and checked on the web on 28 November 2026. Each deal shows its product, store, a link to that store, the sale price, the usual price, the discount, and when its price was checked — plus an honest verdict on whether it is really a deal.

Built for the [make.fun bounty "Build the best real Black Friday deal finder"](https://make.fun/bounty/black-friday-deal-finder-01) (USDC rewards on Solana — enter free via my referral: https://make.fun/r/0y8y43sq).

## What it does

- Search any product, and filter by category (Laptops, TVs, Audio, Gaming, Phones & Smart Home), store (Amazon, Best Buy, Walmart, Target, Lenovo) and discount (any, 30%+, 50%+).
- Sort by biggest discount, biggest saving in dollars, lowest price, or name.
- Every card shows the sale price, the struck-through usual price, dollars saved, the discount, and a verdict badge computed from the numbers: **REAL DEAL** (30% off or more), **GOOD DEAL** (15–29%), **WEAK** (under 15% — a small cut, labelled honestly).
- The same product at two stores is flagged on the card ("Also at: …"), so a shopper can compare at a glance.

## How the deals were verified

All 36 prices were read from deals sources that name the store (The Shortcut, iClarified, TradingView, Durostechx, Mashable, TechResearchOnline, BeeBulletin, Miles to Memories) on 27–28 November 2026. The check time — 28 Nov 2026, 09:15 WIB — and the reporting source are printed on every card. Links go to each store's own search for that product, so the live price can be confirmed before paying. Prices can change or sell out; nothing here is a guess.

DealHound is an independent list, not affiliated with any store, and no store paid for a listing.

## Run it

```sh
# serve the site (any static server works)
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

## Hand-in

`main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `buildDossier` from `vendor/makefun-frontend.ts` (the kit's copy, unchanged).

- `app/index.html` — page shell and controls
- `app/style.css` — the site's own design
- `app/app.js` — rendering, search, filters, sorting, verdicts
- `app/deals.json` — the 36 checked deals
- `screenshots/` — 4 real renders of the site
