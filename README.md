# black-friday-deal-finder-01-v1

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/itslanaa/black-friday-deal-finder-01-v1/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/itslanaa/black-friday-deal-finder-01-v1/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

TruePrice Friday — 36 real Black Friday deals, checked on 27 Nov 2026 (21:32 WIB / 14:32 UTC) against the store page or a deals tracker naming the store. Every card shows the sale price, the usual price, the discount (computed, not typed), the dollars saved, a verdict, the store, the check time and the source — plus why the verdict was given.

## The verdict system

- **NEW LOW** — the lowest price ever tracked for that product.
- **STRONG** — a deep cut off a price shoppers actually paid.
- **FAIR** — a real but routine cut.
- **WEAK** — the big % comes from a list price nobody paid. Two such rows are shown on purpose, including the Hisense 98-inch TV ($2,500 list, ~$1,100 street) and the Apple Store AirPods Pro 3 ($249 + a $50 gift card, not a price cut).

The site also compares the same product across stores for 5 products (AirPods Pro 3, Switch 2 bundle, Sony XM6, Apple Watch Series 12, AirTag 2), so a shopper can see the lowest cash price at a glance.

## Run it

Open `app/index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8080 --directory app
# then open http://localhost:8080
```

Search, category, store, minimum-discount and verdict filters all run locally, offline, with no network request. Screenshots in `screenshots/` are renders of this site: cover, filtered search, compare table, phone.

## How prices were checked

Each deal was checked in the build session on 27 Nov 2026 against the store or a deals tracker (9to5Toys, 9to5Mac, MacRumors, Slickdeals, DealNews, PhoneArena, CNN Underscored). A deal whose price had moved or could not be confirmed was left out. Prices move on Black Friday — check at checkout.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6qjs4159&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
