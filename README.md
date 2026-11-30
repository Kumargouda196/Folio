# Folio — An Independent Bookshop

A single-page bookstore front end built with **React 19 + JavaScript (JSX) + Vite**, featuring a 3D animated
hero (Three.js via `@react-three/fiber` and `drei`), a filterable shop, quick-view modals, and a
persistent shopping bag with a mock checkout.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

> On Windows PowerShell, use `npm.cmd` if script execution is restricted.

## What's inside

| Area | Details |
| --- | --- |
| Hero | Procedural 3D hardcover trio with gold foil, floating animation, cursor parallax, orbit rings and sparkles. No external 3D assets. |
| Shop | 12 invented titles, live search, category filters, price/rating sort. |
| Book covers | Generated in code (SVG + CSS) so the site works fully offline. |
| Book of the month | Spotlight section with quote, blurb and add-to-bag. |
| Collections | Six category tiles that filter the shelf. |
| Bag | Slide-over drawer, quantity controls, free-shipping progress, localStorage persistence. |
| Checkout | Mock address/payment form with validation and an order confirmation. |
| Extras | Quick-view modal with format + quantity, newsletter signup, testimonials, footer, toasts. |
| A11y / motion | Keyboard-closable overlays, focusable controls, `prefers-reduced-motion` support. |

## Notes

- Checkout is a front-end simulation — no payment is processed and no data leaves the browser.
- The cart is stored under the `folio-cart-v1` localStorage key.
- All books, authors, reviews and prices are fictional.
