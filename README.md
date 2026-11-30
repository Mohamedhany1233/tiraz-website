# TIRAZ — Website (React + Tailwind CSS)

> **تشغيل سريع:** ثبّت Node.js 20 أو أحدث، وبعدين جوه الفولدر شغّل `npm install` ثم `npm run dev`، وافتح الرابط اللي هيظهر. للنشر: `npm run build`، وارفع فولدر `dist` على أي استضافة (Vercel / Netlify / Cloudflare Pages).

React 19 · Vite · Tailwind CSS v4 · feature-based architecture.
No component CSS: every style is a Tailwind utility. `src/index.css` holds only the
Tailwind import and the TIRAZ design tokens (colours, fonts, easing, keyframes).

## Run

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

Node.js 20.19+ (or 22.12+) is required by Vite 7.

## Structure

```
src/
├── app/                    # App shell: page composition + providers
│   ├── App.jsx
│   └── AppProviders.jsx
├── assets/                 # Brand wordmark + campaign/product photography
├── features/               # One folder per feature, each with a public index.js
│   ├── navigation/         # 01 Header (scroll-triggered logo), full-screen menu
│   ├── hero/               # 02 Campaign slider, autoplay hook, controls
│   ├── categories/         # 03 Shop-by-category tiles
│   ├── featured/           # 04 Selected piece
│   ├── story/              # 05 Why TIRAZ
│   ├── catalog/            # 06 Product explorer: filters, grid, cards, filter transition
│   ├── details/            # 07 In the details (cream section)
│   ├── brand-name/         # 08 The name + tagline lockup
│   ├── footer/
│   ├── products/           # Product data, selectors, gallery, colour swatch (domain)
│   ├── cart/               # Bag state, drawer, toast, header bag button
│   ├── product-view/       # Product details panel
│   ├── search/             # Search overlay + search hook
│   └── info/               # Placeholder sheets (shipping, returns, contact, socials)
├── shared/                 # Feature-agnostic building blocks
│   ├── config/site.js      # Site switches (placeholders, autoplay, header threshold)
│   ├── hooks/              # useInView, useScrolledPast, useFocusTrap, …
│   ├── lib/                # cn(), focus styles, scrollToSection()
│   ├── overlay/            # One-overlay-at-a-time state (menu/search/cart/product/info)
│   └── ui/                 # Button, IconButton, Icon, SectionHeader, Reveal, OverlayShell, …
├── index.css               # Tailwind import + @theme tokens only
└── main.jsx
```

**Rules of the structure**

- A feature exposes what others may use through its `index.js`. Import
  `@/features/cart`, never `@/features/cart/components/...`.
- `shared/` never imports from `features/`.
- Dependencies only point one way:
  `shared` ← `products` ← `cart` ← `catalog` ← UI features (`navigation`, `hero`, `search`, …) ← `app`.
- `@/` is an alias for `src/` (see `vite.config.js` and `jsconfig.json`).

## Brand tokens (Tailwind)

| Token            | Value     | Use                              |
| ---------------- | --------- | -------------------------------- |
| `noir`           | `#100E0E` | Base background                  |
| `graphite`       | `#1B1819` | Panels, image backgrounds        |
| `ash`            | `#4A4244` | Lines; muted text on cream       |
| `cream`          | `#F1EBE2` | Text on dark; the details section |
| `signal`         | `#E8383D` | Limited accent: main buttons, active filter, bag count |
| `font-serif`     | Lora      | Display headings                 |
| `font-sans`      | Inter     | Body and UI                      |
| `font-arabic`    | IBM Plex Sans Arabic | Arabic copy           |

Fonts were matched by eye to the logo presentation. Swap them in
`index.html` (Google Fonts link) and `src/index.css` if TIRAZ uses others.

## Replacing placeholders

Everything in `[brackets]` is a placeholder:

- **Products:** `src/features/products/data/products.js`. Only the
  “Compare Just With Yourself” hoodie is real. Prices, sizes and fabric
  are placeholders, and the T-shirt and pants entries are `placeholder: true`.
  When real products are in, set `showPlaceholders: false` in
  `src/shared/config/site.js`.
- **Policies and social links:** `src/features/info/data/info-pages.js`.
  To turn Instagram/Facebook into real links, change those entries in
  `src/features/footer/data/footer-links.js` to `href`s.
- **Checkout:** the bag runs in the browser only. No orders or payments are
  processed. Connect a commerce backend (e.g. Shopify Storefront API) to go live.

## Behaviour notes

- Header: transparent over the hero with the wordmark hidden, solid Warm Noir
  with the wordmark fading/rising in after 80px of scroll (`SITE.headerSolidAfterPx`).
- Hero: autoplays every 7s. It pauses on hover, keyboard focus, when off-screen,
  when an overlay is open and from the pause button. It never autoplays with reduced motion.
- Filters: old cards fade out, new ones stagger in, grid height eases instead of jumping.
- Quick add: slides in on hover with a mouse and is always visible (round +) on touch screens.
- Overlays: focus is trapped inside, Escape closes, focus returns to the opener,
  and the page behind doesn’t scroll.
- `prefers-reduced-motion` is respected everywhere (`motion-reduce:` utilities).
