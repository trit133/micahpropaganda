# Northmade

A complete multi-page static clothing store built with vanilla HTML, CSS, and JavaScript. No build step, no backend, no frameworks.

## What is this?

Northmade is a demo e-commerce site showcasing thoughtfully made clothing essentials. It features:

- **6 pages**: Home, Shop, Product detail, About, FAQ, 404
- **18 products** with multiple colorways and sizes
- **Shopping cart** with localStorage persistence
- **Wishlist** system
- **Search** overlay
- **Product filters** (category, gender, size, color, price) synced to URL
- **Demo checkout** flow (no real payments)
- **Responsive design** optimized for mobile and desktop
- **Editorial design** with warm neutral palette, Fraunces display serif, and Inter UI font

## Pages

- `index.html` — Homepage with hero, categories, new arrivals, values, newsletter
- `shop.html` — Product grid with filters and sorting
- `product.html?id=...` — Product detail page with gallery, size/color selection, add to bag
- `about.html` — Brand story, materials, factories, values
- `faq.html` — Shipping, returns, sizing, care questions
- `404.html` — Not found page

## Project Structure

```
/
├── index.html
├── shop.html
├── product.html
├── about.html
├── faq.html
├── 404.html
├── css/
│   └── styles.css
├── js/
│   ├── products.js       # Catalog data (18 products)
│   ├── illustrations.js  # Inline SVG garment illustrations
│   └── main.js           # Shared UI, cart, search, wishlist
├── img/                  # Static SVG files (fallback)
├── favicon.svg
└── README.md
```

## Running Locally

Any static file server works. Examples:

**Python 3:**
```bash
python3 -m http.server 8000
```

**Node.js (http-server):**
```bash
npx http-server -p 8000
```

**PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Features

### Cart & Checkout
- Slide-out cart drawer on every page
- Items persist in localStorage across pages and reloads
- Quantity controls, remove items
- Free shipping progress bar ($75 threshold)
- Demo checkout modal with form validation
- Order confirmation clears cart

### Product Pages
- Image gallery with colorway thumbnails
- Color swatches that update the main image
- Size selector with sold-out states
- Quantity picker
- Add to bag (disabled until size selected)
- Materials & care accordion
- Related products section

### Shop Filters
- Category, gender, size, color, price filters
- Filters sync to URL query string
- Sort by featured, price (low/high), newest
- Result count and empty state

### Search
- Overlay search with live filtering
- Shows product name and price
- Links to product pages

### Wishlist
- Heart icon on product cards
- Persists in localStorage
- Visual feedback for saved items

## Design System

**Colors:**
- Bone: `#F6F4EF` (background)
- Charcoal: `#1C1B19` (text)
- Olive: `#6B7C5E` (accent)
- Stone: `#C4BAA8` (mid-tones)

**Typography:**
- Display: Fraunces (serif, headings)
- UI: Inter (sans-serif, body)

**Components:**
- Buttons, cards, badges
- Accordions, modals
- Form inputs with validation
- Toast notifications

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge). Requires JavaScript enabled.

## Notes

- All product images are inline SVGs generated from the catalog data
- No external dependencies or CDNs (except Google Fonts)
- Fully static, can be hosted on GitHub Pages, Netlify, Vercel, etc.
- No tracking, analytics, or cookies
- Demo site — checkout does not process real payments

## License

MIT License — free to use for learning or as a template.