# Book Nook

Bumpa take-home: React Native bookstore app with a local mock API (no backend).

## Preview

<p>
  <img src="docs/screenshots/home.jpg" alt="Home" width="220" />
  <img src="docs/screenshots/category.jpg" alt="Category" width="220" />
  <img src="docs/screenshots/book-details.jpg" alt="Book details" width="220" />
  <img src="docs/screenshots/cart.jpg" alt="Cart" width="220" />
</p>

## Features

- **Browse** — Home rails (promo, top of week, vendors, authors) and Category with filters, search, and pagination
- **Book details** — Cover, vendor, rating, favorite, quantity, add to cart (with fly-to-cart animation)
- **Cart & checkout** — Live totals, place order, thank-you → order status → feedback → Done back to Home
- **Account extras** — Favorites, notifications, profile links (orders, addresses, offers, help)

## Technical choices

- **Redux Toolkit** for cart, favorites, and orders — simple domains, typed selectors
- **React Navigation** native tabs + nested stacks for the real flows (details, checkout, etc.)
- **NativeWind** + Nunito Sans with `nook-*` tokens for UI
- **Reanimated** for fly-to-cart and the cover entrance into details
- **Mock API** in `src/api/` with latency / force-error knobs so loading and retry are easy to demo
- Screens kept thin (~150 lines); logic lives in feature hooks/components

Lifecycle on details: `useBookDetails` loads with a request guard, skeleton while waiting, error + retry on failure.

Lists paginate (10/page), use `FlatList` where it matters, memoize cards, and lazy-load covers.

## Layout

```text
src/
  api/            mock service, fixtures, config knobs
  components/     shared UI (PriceTag, skeletons, …)
  features/       books, cart, category, checkout, home, orders, …
  navigation/     tabs, stacks, navigate helpers
  store/          store + typed hooks
  theme/          colors, fonts, layout
  types/ utils/
__tests__/
docs/screenshots/ app previews
```

Screens stay under ~150 lines; hooks/components do the heavy lifting.

## Setup

Node `>= 22.11`.

```sh
yarn
yarn start
```

```sh
yarn android
```

iOS:

```sh
bundle install
cd ios && bundle exec pod install && cd ..
yarn ios
```

Rebuild the native app after changing native modules or fonts (Fast Refresh isn’t enough).

```sh
yarn test --watchAll=false --runInBand
```

Mock API helpers (`src/api/config.ts`):

```ts
import { mockApiConfig } from './src/api';

mockApiConfig.setLatencyMs(800);
mockApiConfig.failNextRequest();
mockApiConfig.reset();
```
