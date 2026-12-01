# EGO — Playable Streetwear Prototype

EGO is a static, interactive streetwear storefront and lookbook prototype. Its central interaction is a character-led hero that lets visitors explore different looks, then continue into product discovery, product details, and supporting brand pages.

> **Project status:** front-end prototype. The repository does not include a production commerce backend, payment processor, inventory service, or customer-account service.

## Experience

- Cinematic warehouse-inspired hero and interactive character selector.
- Eight curated looks with metadata and progress state.
- Product catalog with category and product discovery.
- Lookbook, brand/world pages, and help content.
- Product detail and size-guide dialogs.
- Bag and wishlist interactions with browser persistence.
- Search, responsive navigation, keyboard support, and mobile touch gestures.
- Static product data and sanitization helpers kept separate from rendering logic.

## Technology

- HTML5 and CSS3.
- Vanilla JavaScript.
- Local assets for product imagery and lookbook content.
- Browser storage for prototype bag, wishlist, and recent-item state.
- No build framework is required for a local preview.

## Project structure

```text
.
├── assets/
│   ├── looks/          # Lookbook character artwork
│   ├── products/       # Product imagery
│   └── variants/       # Product/look variants
├── index.html          # Application shell
├── styles.css          # Core visual system
├── animations.css      # Motion layer
├── data.js             # Product and look data
├── i18n.js             # Language-related content
├── sanitize.js         # Safe rendering and input helpers
├── protect.js          # Front-end protection helpers
├── app.js              # Main application behavior
├── animations.js       # Animation orchestration
├── scripts/verify.mjs  # Static checks and JavaScript syntax checks
└── .github/workflows/  # Automated quality checks
```

## Run locally

Python:

```bash
python -m http.server 8080
```

Open http://localhost:8080.

Any static HTTP server can be used. Do not rely on opening the page through `file://` for final browser testing.

## Quality checks

Run the repository's verification script:

```bash
node scripts/verify.mjs
```

The check validates required application files, local resources referenced by the HTML/CSS entry points, and JavaScript syntax. The same check runs in GitHub Actions on pushes and pull requests.

## Production integration boundary

Before treating this as a live store, connect and test server-side services for:

- Product catalog, inventory, and price authority.
- Customer identity and account management.
- Cart persistence and order creation.
- Payment authorization, confirmation, refunds, and webhook verification.
- Shipping, order notifications, and customer support.
- Privacy policy, retention, and applicable consumer requirements.

Never trust browser storage or client-side prices as the source of truth for a real order.

## Attribution and assets

Keep ownership and licenses for supplied product imagery, brand assets, fonts, and third-party code documented. Do not redistribute client or third-party media without permission.
