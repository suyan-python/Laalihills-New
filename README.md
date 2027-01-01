# Laali Hills shop

A MERN shop for Laali Hills: React + Vite storefront, Express API, and MongoDB (Mongoose) orders, in two npm workspaces (Node 22 or newer).

## Run it

```
cp server/.env.example server/.env   # then fill in what you have; QR and COD work without keys
npm install
npm run dev               # Express on 8787 + Vite on 5174: open http://localhost:5174
npm run build             # production files in client/dist (Vite build + react-snap prerender)
npm run start             # Express serves the built site on http://localhost:8787
npm test                  # server checks (node --test)
```

`npm run build` runs Vite and then `client/scripts/prerender.mjs`, which uses react-snap with a local Chrome or Edge to write a real HTML page for each clean route into `client/dist/<route>/index.html`. Express serves that page for the route and falls back to `client/dist/index.html` if prerendering was skipped. The build machine needs Chrome or Edge; set `PUPPETEER_EXECUTABLE_PATH` if it lives somewhere else, or set `SKIP_PRERENDER=1` to build the plain SPA. `npm run build:spa -w client` skips the snap step. The snap script also writes `.br` and `.gz` copies of every text file and adds a `modulepreload` line for the route's own page chunk, so Express can send pre-compressed files with `Content-Encoding` and `Vary: Accept-Encoding` without compression work at request time.

`npm run dev` runs both packages together. In production, Express serves the built client and the API on the same origin, so set `PUBLIC_URL` to the real https address. For a local production try (`npm run build` then `npm run start`), set `PUBLIC_URL=http://localhost:8787` in `server/.env`; the value in `server/.env.example` is for `npm run dev`.

Checkout calls `POST /api/checkout`; the order is saved and shown in the bag drawer.

## How the frontend talks to the backend

The storefront calls the API with relative URLs: `GET /api/config` when checkout opens and `POST /api/checkout` when the shopper places an order.

- **Development (`npm run dev`)**: open `http://localhost:5174`. Vite proxies `/api` and `/pay` to Express on `http://127.0.0.1:8787`, so the browser stays on one origin and there is no CORS setup to do.
- **Production (`npm run build` then `npm run start`)**: open `http://localhost:8787` (or your real domain). Express serves the built site from `client/dist` and the `/api` routes from the same origin.
- **Separate hosting**: production builds use the live backend at `https://laalihills-new.onrender.com` by default, and can override it with `VITE_API_URL` in `client/.env.production` (or the frontend host's environment variables). Local development still uses the Vite proxy. On the backend, `CLIENT_ORIGIN` can list the frontend's exact origin(s), comma-separated with no trailing slash, for example `https://your-frontend.example,http://localhost:5174`; when it is left blank, the API allows any browser origin so separate frontend deployments still work.

### Backend on Render (separate from the frontend)

Deploy the repository as a **Web Service** with **Root Directory** set to `server`, **Build Command** set to `npm install` (Express needs no build step), and **Start Command** set to `npm start`. Set these environment variables in the Render dashboard (the local `server/.env` is not uploaded):

- `MONGODB_URI` — the full Atlas URI with database name, for example `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net/laalihills?retryWrites=true&w=majority`
- `CLIENT_ORIGIN` — optional; your deployed frontend address, for example `https://laalihills.vercel.app` (comma-separate more than one). Leave blank to allow any origin.
- `PUBLIC_URL` — your Render service address, for example `https://laali-hills-api.onrender.com`
- `PAYMENTS` — `test` for now, or `live` only when `PUBLIC_URL` is the real https address
- `PAY_QR_IMAGE` — optional; use a full `https://` image address or leave blank for `/assets/pay/esewa.jpg` (the frontend serves its own copy of that asset)
- `RESEND_API_KEY`, `MAIL_FROM`, `ORDERS_TO` — optional, for order emails

In MongoDB Atlas, allow Render's connections under **Network Access** (for example `0.0.0.0/0` if you cannot add Render's outbound IPs). In the frontend's build settings, set `VITE_API_URL` to the Render service address. `PORT` and `NODE_ENV=production` are set by Render; MongoDB is required in production, so the service will stop with a clear error rather than lose orders if `MONGODB_URI` is missing or blocked.

## How paying works

At checkout the shopper chooses **Pay online** or **Cash on delivery (COD)**.

1. The bag lives in the shopper's browser (`localStorage`, key `lh-bag`). Checkout remembers the last delivery details in `lh-checkout` so returning shoppers do not retype them. At checkout the browser sends only item keys, quantities, delivery area, chosen payment method, a payment reference for online payments and delivery details. The server prices everything from `server/src/catalog.js` (the same file the storefront renders from) and saves the order to MongoDB.
2. **Pay online**: choosing it slides down a payment QR (`PAY_QR_IMAGE`, default `/assets/pay/esewa.jpg`). The shopper scans it in their bank or wallet app, pays the total shown, may add a transaction reference, and places the order. The order is saved as `status: "pending"`, `method: "online"`, with `ref` when a reference was given. Check your bank or wallet, then set the order's `status` to `"paid"` in the `orders` collection once the money has arrived.
3. **Cash on delivery**: the order is saved as `status: "cod"`, `method: "cod"`. The shop packs it and collects the total at the door. Update the status by hand if you track orders through dispatch and delivery.
4. On every new order the server emails the buyer and the shop once `RESEND_API_KEY`, `MAIL_FROM` and `ORDERS_TO` are set. COD mails say what to collect; online mails ask the shop to confirm the payment and include the reference. If an email fails, `mailed` stays unset and the server tries again every 5 minutes.
5. `GET /api/config` tells the storefront the available methods and the QR path.

eSewa and Khalti are **not switched on**. Their config, provider code (`server/src/services/providerState.js`), return routes (`/pay/esewa/return`, `/pay/khalti/return`), pay-on-return flow (`client/src/hooks/usePayResult.js`) and the payment re-check loop stay in the repo for later. To switch them on, add them to `config.methods` and the checkout UI, and adapt the online/COD handling in `server/src/services/paymentService.js`.

The server refuses to start if `PAYMENTS` is anything other than `test` or `live`, or if it is `live` without an https `PUBLIC_URL`.

### Orders and MongoDB

Orders live in the `orders` collection, shaped by `server/src/models/Order.js`. `MONGODB_URI` defaults to `mongodb://127.0.0.1:27017/laalihills`.

- In local test mode (`PAYMENTS` not `live` and `NODE_ENV` not `production`), on the default local address `mongodb://127.0.0.1:27017/laalihills`, if MongoDB is not running and `ORDER_STORE` is blank, the server logs a loud warning and falls back to an in-memory order store so the shop can still be tried. Those orders last only until the server stops and never reach MongoDB.
- Once `MONGODB_URI` points at any other database (for example MongoDB Atlas), MongoDB is required: the server will not silently fall back to memory, and stops with a clear error if it cannot connect. Every order is saved in the `orders` collection.
- `ORDER_STORE=mongo` makes MongoDB mandatory even on the default local address; `ORDER_STORE=memory` forces the temporary store (use only for a quick test without a database).
- If the database name is missing from `MONGODB_URI`, MongoDB may use its default `test` database. Include the name, for example `.../laalihills?retryWrites=true&w=majority`, then look in the `laalihills` database, `orders` collection.
- In `NODE_ENV=production` or `PAYMENTS=live`, MongoDB is always required: the server will not start without it, so orders are never lost.
- Old `server/orders/*.json` files can be copied into MongoDB with `npm run migrate:orders -w server` (add `-- --dry-run` to preview). The old files are left in place.

## Payment QR

The repo ships the payment QR at `client/public/assets/pay/esewa.jpg`. Replace that file with your own payment QR from your bank or wallet (keep the name), or set `PAY_QR_IMAGE` in `server/.env` to another local path such as `/assets/pay/qr.png` or an `https://` address. Checkout shows it whenever the shopper chooses Pay online, with the order total above it. If the env value is not a local path or an https address, the server falls back to `/assets/pay/esewa.jpg`.

## Before going live

- Real prices and pack sizes in `server/src/catalog.js`, and the two delivery prices there (`DELIVERY`: they are placeholders until the shop confirms them). Both the storefront and the server read this file, so they cannot disagree.
- Replace the payment QR at `client/public/assets/pay/esewa.jpg` (or point `PAY_QR_IMAGE` at your own image) and place a real test order to check that it scans and shows in the checkout drawer.
- MongoDB: point `MONGODB_URI` at your database and make sure it is backed up. It holds customers' names and addresses.
- Order emails: make a Resend key, verify the shop's domain with Resend, then set `RESEND_API_KEY`, `MAIL_FROM` and `ORDERS_TO`. Place one test order and check that both emails arrive.
- `PAYMENTS=live` and `PUBLIC_URL` set to the real https address.
- Replace the sample contact `hello@laalihills.com`: it lives in `server/src/catalog.js` (`CONTACT_EMAIL`) and in `client/src/` (search for `hello@`).
- Search and link previews: `client/index.html` holds the default title, description, canonical, `og:` and Twitter lines, and the Organization/WebSite JSON-LD. `usePageMeta` updates the title, description, canonical, `og:` and Twitter text per route, and react-snap writes those values into each route's HTML. `client/public/robots.txt` and `client/public/sitemap.xml` name `https://laalihills.com`; change all of these if the shop goes live on another address, or previews show no picture and search engines are pointed at the wrong host.
- At the host: send http to https. `POST /api/checkout` is rate-limited to 60 tries per 15 minutes per address in Express; adjust `server/src/routes/api.js` if needed.
- Social links: the four footer icons (Instagram, Facebook, TikTok, X) point to each platform's home page. Replace them with the real Laali Hills profile addresses in `client/src/components/layout/Footer.jsx` (search for `foot__social`), or remove the icons, before launch.
- The four policy pages are drafts. Search them for `CONFIRM` and settle each point (delivery times, return window, refund timing, company details, VAT) before launch.
- eSewa and Khalti are not connected yet; their code stays in the repo for later.

## Structure

- `client/` — React storefront (Vite). `client/src/pages/` holds the home, brand story, help and four policy pages. `client/src/App.jsx` wires clean routes and legacy redirects; `client/src/components/layout/` holds the icon sprite, header, tab bar, footer, layout shell and legacy `.html` redirect. `client/src/components/home/`, `shop/`, `story/` and `ui/` hold the sections and shop pieces. `client/src/context/` holds the bag and shop UI state, `client/src/hooks/` the page behaviours (reveal, header, scroll spy, story motion, hero pan, holiday wish, checkout result), `client/src/services/` the catalog helpers, storage and checkout API calls. `client/src/styles/` keeps the original cascade split into numbered files imported in order by `index.css`.
- `server/` — Express API. `server/src/app.js` builds the app from injected config and order store; `server/src/index.js` is the entry point. Config, Mongoose model, order repository, pricing, payment providers, order finishing/re-check, email and routes live under `server/src/`. `server/test/` holds the `node --test` checks.
- `server/src/catalog.js` — the single product, price, delivery and contact list used by both the storefront and the server.
- `client/scripts/prerender.mjs` — runs react-snap over the clean routes after the Vite build. `client/public/robots.txt` and `client/public/sitemap.xml` are copied into `client/dist/` by Vite.
- Assets live in `client/public/assets/` and are served at `/assets/`. Photos named `story_*.webp` were generated with Magnific to set the picture style; replace them with real photographs when you have them.

### Pages and links

Clean URLs: `/`, `/our-story`, `/help`, `/shipping`, `/returns`, `/privacy`, `/terms`. Old `.html` links (`/index.html`, `/our-story.html`, …) redirect to the clean URL with `301` on the server, keeping `?pay=…`; the client redirect also keeps `#…` fragments for in-app navigation.

### Motion and the holiday note

- Nothing is moved by script while the page scrolls: Safari scrolls on its own and scripts lag a moment behind, which shows as shaking. The phone hero glides with one browser animation (`client/src/hooks/useHeroPan.js`), live blurs are drawn into the pictures, and whatever is off screen stands still (`.is-away`). Please keep it that way.
- Smooth scrolling is the browser's own `scroll-behavior: smooth` on `html.is-ready`: same-page links to a section glide there, a link from another page lands at once, and reduced-motion visitors get instant jumps. The class is removed from prerendered HTML before the app boots so hash landings do not slide down from the top.
- The holiday note (`#wish`) comes up each time someone lands on the home page, until they press one of its buttons. To see it again after closing it, refresh the page, or open the site with `?holiday` at the end of the address. The holiday bar (`#bar`) sits above the menu. Both stop by themselves after 15 January 2027. For the next season change `LAST_DAY` in `client/src/hooks/useHolidayWish.js` and `client/index.html`, the words in `client/src/components/home/HolidayWish.jsx` and `HolidayBar.jsx`, and give the two saved names (`lh-wish-2026` in `useHolidayWish.js` and `ShopUiContext.jsx`, `lh-bar-2026` in the same files and `client/index.html`) a new year, so people who closed them see the new ones.

### Speed, phones and hydration

- Fonts are self-hosted in `client/public/fonts` (Marcellus and Jost, latin subset) and preloaded in `client/index.html`; the site makes no font requests to other hosts. To change them, replace the woff2 files and edit the `@font-face` lines in `client/src/styles/01-tokens.css`. `client/public/site.webmanifest` and `client/index.html` hold the app name, theme colour and icons.
- Each route's HTML is prerendered, so the first paint does not wait for JavaScript. `client/src/main.jsx` calls `hydrateRoot` when `#root` already has the prerendered children (and `createRoot` otherwise, for development). The home page is in the main bundle; the story and the five help/policy pages are separate chunks loaded through a small module cache in `client/src/App.jsx`. `preloadRoute` fetches the current route's chunk before hydration, and the rest are warmed on idle (skipped on `navigator.connection.saveData`) or when a link is hovered, focused or touched. Do not wrap these pages in `React.lazy` or `<Suspense>`: a client-rendered snapshot has no Suspense markers, so hydration would replace the page.
- React-snap captures the plain first render. Effects that would change attributes or classes on load (holiday bar and wish, checkout config, scroll-in classes, scroll spy, solid header) are skipped while `navigator.userAgent === "ReactSnap"` through `client/src/services/prerender.js`. Saved bag and holiday flags are read in layout effects after hydration. `useReveal` marks what is already on screen as visible before adding `lh-anim` to `<html>`, so prerendered copy is visible with JavaScript off and only below-the-fold sections animate in afterwards.
- Adjacent text in JSX is one text node in prerendered HTML but several on the client, which React reports as a hydration mismatch. Keep mixed text in one expression or template literal: for example a `<span>Tastes of</span>` element followed by one template literal holding the space and the notes, not `text {" "} text`.
- The phone layer is `client/src/styles/42-v5-mobile.css`, imported last in `client/src/styles/index.css`: 44 px touch targets, safe-area insets for the header, tab bar, drawers and toast, the bottom-sheet quick view, a scroll-locked menu, hidden heavy hero layers on small screens, `100dvh` drawer heights, and the back-to-top button placed above the bottom shop bar. On phones the back-to-top button appears while scrolling up (wider screens always show it after a screen and a half); that rule is in `client/src/hooks/useSiteChrome.js`. Drawers use native `<dialog>.showModal()`, which keeps the page behind them inert; `html:has(dialog[open])` stops background scrolling.
- Relative to the prerendered pages, the stylesheet has one fixed cascade order. Do not wrap or reorder structural siblings that the selectors depend on (`.bar:not([hidden]) ~ .nav`, `.say2--doors + .cast2`, `.cast2 + .who3`, `.foot__ridge + .foot__land`, `.her3__say + .her3__pic`), and do not add `data-open` to any ancestor of the quick-view triggers other than the quick-view trigger itself.

### Tailwind CSS

Tailwind CSS v4 is installed for the client and added through `@tailwindcss/vite` in `client/vite.config.js`. Its entry is `client/src/styles/43-tailwind.css`, imported last by `index.css`.

- Preflight is left out: the existing sheets already reset the page, and preflight would change their base sizes. Tailwind's default theme is loaded, with the brand tokens mapped in `@theme` to the `--lh-*` variables: `bg-paper`, `bg-field`, `text-ink`, `text-muted`, `bg-laali-red`, `text-hills-green`, `bg-soil`, `border-rule`, `font-serif` (Marcellus) and `font-sans` (Jost).
- Utilities are unlayered and come after the numbered sheets, so a Tailwind class overrides an equal-specificity legacy class; a more specific legacy selector still wins. The numbered sheets can stay as they are, and new components can use utilities; `client/src/components/ui/SkipLink.jsx` is the small reference example.
- Brand rules still apply to Tailwind classes: radius 0 (use `rounded-none`), no shadows or gradient fills, one red on paper. Do not import Tailwind preflight or `@import "tailwindcss"` into this cascade.
- This is an npm workspace. Install packages once from the repository root (`npm install -D some-package -w client`), which writes to the root `package-lock.json`; do not create a separate `client/package-lock.json`.

### Voice

Quiet, premium, led by where it comes from. Speak through the makers: the women, villagers and farmers who grow and pick it. Short, plain sentences, facts given plainly. No literal "luck" and no pressure to hurry: the small harvest is mentioned once, under the hero on the home page, and nowhere else. No guilt or tired-mother tone, no clichés, no exclamation marks. The seven characters are "Named for you" or "The Seven" in every visible word (never "people", they are characters; never "the cast"; `cast` survives only in class and file names).

## This is v2

A quieter version of `../website`: more space, slower motion, centred openings, pause lines and a ritual section. Its styles sit at the end of `client/src/styles/` (search for `V2`).

## This is v3

Built on v2. Home is ordered for buying: four doors (coffee, tea, gifts, for her), the range with a mood line on each card, a gift finder ("Who is it for?"). On phones a shop bar stays at the bottom of the screen.

- New sections: "For her" (lavender) on the home page and "The women of the hills" on Our story.
- The two gift boxes are filled by the buyer (`choose: true` in `server/src/catalog.js`). Their bag key and order line carry the choice (`gift-hero:kala`, "Gift set, hero edition, with Kala"). The set's `price` covers the box and the tin; the shop price of what goes inside is added to it.
- The coffee and tea gift boxes (`set: true` in `server/src/catalog.js`) are sold beside their picture at the top of each shelf. Their price is the sum of what is inside, with the box free (confirmed 2026-12-25). Change it by hand if a coffee or tea price changes.
- The v3 styles sit in the last block of `client/src/styles/` (search for `V3`). Mood lines live in `server/src/catalog.js`; gift finder lines live in `client/src/components/shop/FinderResult.jsx` (`FOR`).
- Large photos have a light copy beside them (`name_s.webp`, 1000 px wide, 1500 px for the full-width ones) that phones and small cards load through `srcset`. When you replace a photo, make its light copy again and raise the `?v=` number on both: `ffmpeg -i name.webp -vf scale=1000:-2 -c:v libwebp -quality 80 name_s.webp`. The seven figures in `assets/cast` have the same, 900 px tall; add `format=rgba,lutrgb=a='if(lt(val,8),0,val)'` after the scale, or a faint box shows around them.
- 4K photo masters are in `../photo-masters-4k`. The site uses smaller copies in `client/public/assets/img`. The newest set, with the site names, is `set-12-real-moments` (its `alt_*` files are spares).

### Home layout (v3)

The home page runs: hero art, the statement in its lintel frame, the four doors, Named for you (the seven side by side, `#named-for-you`), two shelves (`#coffee`, `#tea`, each with a coloured side that stays while you scroll), what comes with every order, gifts, the makers, a picture strip, where it goes, corporate, and the story teaser with the lintel band under its picture.

### Photos (v3)

New 4K photographs are in `../photo-masters-4k` (17 files). The handover mockups are now served at 2560 px from the 4K scenes. The site copies in `client/public/assets/img` are smaller WebP versions.

### Photo set 2

Every photograph was remade with Google Nano Banana 2.1 in Magnific at 4K, in one consistent look. The masters are in `../photo-masters-4k/set-2`. Three wide pictures (`pause_pour`, `pause_joy`, `pause_slow`) were made for the pause lines, with the people at the edges so the text panel does not cover them.
