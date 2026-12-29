# Laali Hills website

The React/Vite shop site plus its Node payment server (Node 22 or newer).

## Run it

```
npm install
npm run dev               # React app at http://localhost:5174
npm run build              # production files in dist/
node --env-file-if-exists=.env server.js
node --test                # payment-server checks
```

The Node server serves the built site at http://localhost:8787. Checkout is a visual preview only; the page does not call the payment API or send customers to a payment provider. Connect and test the payment flow before enabling it for orders.

## How paying works

The current React checkout is a preview and does not call these endpoints. The server integration below remains in place for future gateway work; keep `PAYMENTS=test` until that integration has been completed and verified.

1. The bag lives in the shopper's browser. At checkout the server prices it from `products.js` (it ignores any price the browser sends), saves the order to `orders/<id>.json` as `pending`, and hands over to eSewa (a signed form) or Khalti (a payment link).
2. When the shopper comes back, the server asks eSewa (status check) or Khalti (lookup) directly. Only a confirmed, matching amount marks the order `paid`. Other states: `checking` (the provider has not confirmed yet: check the merchant dashboard before shipping; an eSewa reply that does not verify also shows this and leaves the order open), `cancelled`, `failed`.
3. Some people pay and close the tab before they come back. Every 5 minutes the server asks the provider again about open orders (`pending` for 2 hours after checkout, `checking` for 24 hours) and marks the ones that were paid. This only runs while the server is running: after a long stop, check the merchant dashboard against `orders/`.
4. When an order is marked `paid`, the server emails the buyer a confirmation and the shop the packing details. If the email service is down it tries again every 5 minutes for a day. The order file says `"mailed": true` once both have gone out.
5. Ship only orders whose file says `"status": "paid"` **and** `"test": false`. A test payment is also marked `paid`, but no money moved.

The server refuses to start if `PAYMENTS` is anything other than `test` or `live`, or if it is `live` without an https `PUBLIC_URL` and at least one payment key. If `PAYMENTS` is not set at all it runs test payments and says so when it starts.

## Test payments (PAYMENTS=test)

- eSewa UAT: eSewa ID 9711111111, password Nepal@123, token 123456.
- Khalti sandbox: set `KHALTI_SECRET_KEY` from test-admin.khalti.com. Test Khalti IDs 9800000000 to 9800000005, MPIN 1111, OTP 987654.

## Before going live

- Real prices and pack sizes in `products.js`, and the two delivery prices there (`DELIVERY`: they are placeholders until the shop confirms them).
- Order emails: make a Resend key, verify the shop's domain with Resend, then set `RESEND_API_KEY`, `MAIL_FROM` and `ORDERS_TO`. Place one test order and check that both emails arrive.
- `PAYMENTS=live`, the eSewa product code and secret, the live Khalti key, and `PUBLIC_URL` set to the real https address.
- Host it somewhere with a lasting disk for `orders/` (or move orders to a database), and back that folder up: it holds customers' names and addresses.
- Replace the sample contact `hello@laalihills.com` in `src/pages/`, `src/components/SiteChrome.jsx` and `app.js` (search for `hello@`).
- Link previews (WhatsApp, Facebook) read the `og:` lines at the top of `index.html` and `our-story.html`. They name `https://laalihills.com`; if the shop goes live on another address, change it there, or the preview shows no picture.
- At the host: send http to https, and limit how often one visitor can call `/api/checkout` (about 10 a minute). Each call writes an order file, and the server does not count visitors itself.
- The static copy for Netlify (`laali-hills-v5.zip`) shows the site but cannot take orders: checkout is not connected yet. Its `_headers` file keeps the copy out of search engines; delete that one line if it ever becomes the public site.
- International cards are not connected yet: eSewa and Khalti are Nepal wallets.

## Pages
- `src/pages/` contains the shop, brand story, contact/help and four policy pages. `src/App.jsx` selects a page for its existing `.html` URL.
- `src/components/SiteChrome.jsx` contains the shared icon sprite, header, tab bar and footer. `site.js` runs on every page (menu, header, bag count, scroll motion); `app.js` runs on the home page only.
- `npm run dev` starts Vite for development. `npm run build` copies the images and legacy page scripts into `dist/`; the Node server serves that output and keeps its API routes available.
- The shared header and footer live in `src/components/SiteChrome.jsx`.
- The four policy pages are drafts. Search them for `CONFIRM` and settle each point (delivery times, return window, refund timing, company details, VAT) before launch.
- Photos named `story_*.webp` were generated with Magnific to set the picture style. Replace them with real photographs when you have them.

## This is v2
A quieter version of `../website`: more space, slower motion, centred openings, pause lines and a ritual section. The changes sit in one block at the end of `styles.css` (search for `V2`). To run it beside v1: `node server.js 8788`.
- Social links: the four footer icons (Instagram, Facebook, TikTok, X) point to each platform's home page. Replace them with the real Laali Hills profile addresses in `src/components/SiteChrome.jsx` (search for `foot__social`), or remove the icons, before launch.

## This is v3
Built on v2. To run it beside the others: `node server.js 8789`.
- Home is ordered for buying: four doors (coffee, tea, gifts, for her), the range with a mood line on each card, a gift finder ("Who is it for?"). On phones a shop bar stays at the bottom of the screen.
- New sections: "For her" (lavender) on the home page and "The women of the hills" on Our story.
- The two gift boxes are filled by the buyer (`choose: true` in `products.js`). Their bag key and order line carry the choice (`gift-hero:kala`, "Gift set, hero edition, with Kala"). The set's `price` covers the box and the tin; the shop price of what goes inside is added to it.
- The coffee and tea gift boxes (`set: true` in `products.js`) are sold beside their picture at the top of each shelf. Their price is the sum of what is inside, with the box free (confirmed 2026-12-25). Change it by hand if a coffee or tea price changes.
- The holiday note (`#wish`) comes up each time someone lands on the home page, until they press one of its buttons. To see it again after closing it, refresh the page, or open the site with `?holiday` at the end of the address. The holiday bar (`#bar`) sits above the menu. Both stop by themselves after 15 January 2027. For the next season change `LAST_DAY` in `index.html`, the words in `src/pages/HomePage.jsx`, and give the two saved names (`lh-wish-2026` in `app.js`, `lh-bar-2026` in `app.js` and `index.html`) a new year, so people who closed them see the new ones.
- The v3 styles sit in the last block of `styles.css` (search for `V3`). Mood lines live in `products.js`; gift finder lines live in `app.js` (`FOR`).
- Large photos have a light copy beside them (`name_s.webp`, 1000 px wide, 1500 px for the full-width ones) that phones and small cards load through `srcset`. When you replace a photo, make its light copy again and raise the `?v=` number on both: `ffmpeg -i name.webp -vf scale=1000:-2 -c:v libwebp -quality 80 name_s.webp`. The seven figures in `assets/cast` have the same, 900 px tall; add `format=rgba,lutrgb=a='if(lt(val,8),0,val)'` after the scale, or a faint box shows around them.
- 4K photo masters are in `../photo-masters-4k`. The site uses smaller copies in `assets/img`. The newest set, with the site names, is `set-12-real-moments` (its `alt_*` files are spares).
- The hero ends as a terrace: `assets/img/hero_ground.webp` carries the field on below `landscape.webp`. It is drawn by `../photo-masters-4k/hero-ground.js`; run that again if the landscape picture changes. In `styles.css`, `--land` is the height of the drawn scene and `--edge` the height of the new ground.
- Crops from the 4K masters in `../photo-masters-4k`: `slow_beds` from `set-2/pause-slow.png`. The soft leaves at the two sides of the home and story endings are the hero's own (`fore_coffee`, `fore_tea`).
- The seven in the hero, the footer and the "Named for you" strip are `assets/cast/stand_*.webp`: the cast drawings on one height, without shadows. They come from `../photo-masters-4k/hero-people.js` (runs in the browser on the home page). Kala's nanglo is drawn flatter there and her stool reaches the ground, because the hills are seen from the side. The round faces in `assets/spot` are cut to one measure by `../photo-masters-4k/faces.js`.
- Every page ends in the same hills at dusk: `assets/img/hills_dusk.webp` and the seven in evening light (`assets/cast/dusk_*.webp`), drawn from the hero's pictures by `../photo-masters-4k/footer-dusk.js`. Run it again if the hero pictures change. Each person's place is the `--x`, `--y`, `--w` on their line in `src/components/SiteChrome.jsx`.
- Nothing is moved by script while the page scrolls: Safari scrolls on its own and scripts lag a moment behind, which shows as shaking. The phone hero glides with one browser animation (`app.js`), live blurs are drawn into the pictures, and whatever is off screen stands still (`.is-away`). Please keep it that way.

### Voice
Quiet, premium, led by where it comes from. Speak through the makers: the women, villagers and farmers who grow and pick it. Short, plain sentences, facts given plainly. No literal "luck" and no pressure to hurry: the small harvest is mentioned once, under the hero on the home page, and nowhere else. No guilt or tired-mother tone, no clichés, no exclamation marks. The seven characters are "Named for you" or "The Seven" in every visible word (never "people", they are characters; never "the cast"; `cast` survives only in class and file names).

### Home layout (v3)
The home page runs: hero art, the statement in its lintel frame, the four doors, Named for you (the seven side by side, `#named-for-you`), two shelves (`#coffee`, `#tea`, each with a coloured side that stays while you scroll), what comes with every order, gifts, the makers, a picture strip, where it goes, corporate, and the story teaser with the lintel band under its picture.

### Photos (v3)
New 4K photographs are in `../photo-masters-4k` (17 files). The handover mockups are now served at 2560 px from the 4K scenes. The site copies in `assets/img` are smaller WebP versions.

### Photo set 2
Every photograph was remade with Google Nano Banana 2.1 in Magnific at 4K, in one consistent look. The masters are in `../photo-masters-4k/set-2`. Three wide pictures (`pause_pour`, `pause_joy`, `pause_slow`) were made for the pause lines, with the people at the edges so the text panel does not cover them.
