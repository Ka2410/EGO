<p align="center">
  <img src="docs/readme-banner.svg" width="100%" alt="EGO playable streetwear banner" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=600&size=19&duration=2400&pause=850&color=C3FF4D&center=true&vCenter=true&width=760&lines=Playable+streetwear.;Explore+looks%2C+not+just+products.;A+front-end+prototype+built+for+interaction." alt="Animated EGO tagline" />
</p>

<p align="center">
  <a href="https://ka2410.github.io/EGO/"><img src="https://img.shields.io/badge/Live%20Preview-EGO-C3FF4D?style=for-the-badge&logo=googlechrome&logoColor=07100a" alt="EGO live preview" /></a>
  <a href="https://github.com/Ka2410/EGO/actions"><img src="https://img.shields.io/badge/Quality-GitHub%20Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white" alt="EGO quality workflow" /></a>
</p>

<p align="center">
  <img src="assets/looks/look-01-raw-denim.png" width="31%" alt="EGO raw denim look" />
  <img src="assets/looks/look-02-static.png" width="31%" alt="EGO static look" />
  <img src="assets/looks/look-03-violet-mode.png" width="31%" alt="EGO violet mode look" />
</p>

## ⚡ What Is EGO?

EGO is a static, interactive streetwear storefront and lookbook prototype. Its signature experience is a character-led hero that lets visitors move through curated looks, inspect product options, and continue into the wider brand experience.

> **Project status:** front-end prototype. A production commerce backend, payment processor, inventory service, and customer-account service are not included in this repository.

## 🎮 Interaction Map

| Interaction | Behavior |
|---|---|
| Character selector | Mouse drag, touch swipe, trackpad scroll, and keyboard arrows |
| Lookbook | Browse curated looks and filter by mood |
| Product detail | Inspect product information and size guidance |
| Bag | Add and remove items in the prototype |
| Wishlist | Save and revisit items locally |
| Navigation | Responsive desktop and mobile flows |
| Feedback | Toasts and modal states |

<details>
  <summary><strong>How the front end is wired</strong></summary>

  ```mermaid
  flowchart LR
      A[data.js: product and look data] --> B[app.js: application state]
      B --> C[DOM rendering]
      C --> D[Shop / Product / Lookbook]
      B --> E[Browser storage]
      F[sanitize.js] --> B
      G[animations.js] --> C
  ```
</details>

## 🧰 Technology

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js&perline=8" alt="HTML, CSS, JavaScript" />
</p>

- HTML5 and CSS3.
- Vanilla JavaScript.
- Local product and lookbook assets.
- Browser storage for prototype bag, wishlist, and recent-item state.
- No build framework is required for local preview.

## ▶️ Run Locally

```bash
python -m http.server 8080
```

Open http://localhost:8080.

## ✅ Verify the Project

```bash
node scripts/verify.mjs
```

The verification script checks required application files, local HTML/CSS references, and JavaScript syntax. The same check runs in GitHub Actions on pushes and pull requests.

## 🚧 Before Production

A real commerce release still needs server-authoritative inventory and prices, customer identity, persistent carts, order creation, payment authorization and webhooks, shipping, support, and privacy controls.

Never use browser storage or client-supplied prices as the source of truth for an actual order.

<p align="center"><sub>Wear the look. Explore the system.</sub></p>
