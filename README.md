# Atelier Klára Novotná — Fine Art Portfolio & Web-Shop (GitHub Pages Ready)

A static, zero-build personal portfolio and e-commerce storefront crafted in pure **HTML5**, **CSS3**, and **vanilla JavaScript**.

## Core Files for Your GitHub Repository

Copy these files directly into the root of your GitHub repository:

- `index.html` — Artist portfolio, interactive gallery & shop, About Me, and Contact page.
- `videos.html` — Separate YouTube Video Hub (`Videos & Lessons`) with responsive embeds.
- `styles.css` — Archival gallery stylesheet with golden-ratio proportions and 4 curated accent themes.
- `app.js` — Movable/resizable/zoomable multi-window lightbox engine, sliding cart, modular checkout, and CMS-lite Admin panel.
- `gallery-data.json` — All paintings, optional digital courses, videos, and site settings.
- `src/assets/images/` (or your own `images/` folder) — Scanned painting image files.

---

## 1. Deploy to GitHub Pages (Free Static Hosting)

1. Create a new public repository on GitHub (e.g., `atelier-portfolio`).
2. Upload `index.html`, `videos.html`, `styles.css`, `app.js`, `gallery-data.json`, and your `images/` folder to the `main` branch.
3. Open **Repository Settings → Pages**.
4. Under **Build and deployment**, set **Source** to `Deploy from a branch`, choose `main` and `/ (root)`, and click **Save**.
5. Your live site will appear at `https://<your-username>.github.io/<repo-name>/` within 1–2 minutes.

---

## 2. How to Upload New Paintings Permanently

1. Click the discreet **Admin** button in the website footer (or press `Ctrl + Shift + A` / `Cmd + Shift + A`).
2. Enter your studio passcode: **`3142718`**.
3. In the **Artworks & Shop** tab, upload a painting photo for instant preview in your browser (or paste a relative path like `./images/new-painting.jpg` after adding the JPG to your repo's `images/` folder), fill in the title, dimensions, price in CZK/EUR, and story, and click **Add to Gallery**.
4. Live edits are stored immediately in `localStorage` so you can preview them right away.
5. To publish changes permanently for all visitors, open **Export / Import JSON** → click **Download Updated Site Data (JSON)** and commit the downloaded `gallery-data.json` file to your GitHub repository.

> **Tip for Best Performance on GitHub Pages:** For permanent hosting, place your compressed JPG scans (e.g., `1600px` wide) in an `images/` folder in your repository and enter `./images/filename.jpg` in the Image Path field so `gallery-data.json` stays lightweight and fast.

---

## 3. Connect Real Payments (Stripe, PayPal, GoPay, or Comgate)

Open `app.js` and locate `async function handleCheckout(cartItems, customerData)`. Everything is modularized around that single function:

- **Stripe Payment Links (No Backend Required):** Create a Payment Link per painting in your Stripe Dashboard and redirect directly to it inside `handleCheckout`, or call a tiny serverless function (Cloudflare Worker / Netlify Function) that creates a Stripe Checkout Session for multi-item carts.
- **PayPal Checkout:** Load the PayPal JS SDK in `index.html` and mount `paypal.Buttons()` inside the Checkout modal using the calculated `totalEUR`.
- **Czech Payment Gateways (GoPay / Comgate):** Forward the `orderPayload` JSON from `handleCheckout` to a lightweight serverless endpoint holding your private merchant credentials, then redirect the buyer to the returned gateway URL (`window.location.href = gatewayUrl`).

## 4. Connect the Contact Form (Formspree)

1. Create a free form at [Formspree](https://formspree.io/) and copy your endpoint URL (e.g., `https://formspree.io/f/abcd1234`).
2. Open **Admin → Site Content & Theme**, paste the URL into **Formspree Endpoint URL**, save, and export `gallery-data.json`.
