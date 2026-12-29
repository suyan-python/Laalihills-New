// Laali Hills shop (home page). Plain JS, no build step. Loads after site.js, which gives $, $$ and io. Products and prices live in products.js (shared with server.js).
const CURRENCY = "Rs";
const CONTACT = "hello@laalihills.com"; // sample address from the stationery mockup

const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const money = (n) => `${CURRENCY} ${n.toLocaleString("en-IN")}`;
const priceOf = (p) =>
  p.choose
    ? `From ${money(Math.min(...p.faces.map((id) => FOR_SALE[`${p.id}:${id}`].price)))}`
    : money(p.price); // a box the buyer fills costs what goes inside
const icon = (id) => `<svg aria-hidden="true"><use href="#lh-${id}"/></svg>`;
const mark = (p) => icon(p.line === "beans" ? "coffee" : "tea");
const lineName = (p) =>
  ({ beans: "Coffee", leaves: "Tea", gifts: "Gift" })[p.line];
const fullKind = (p) => `${lineName(p)} · ${p.kind.replace(/ tea$/, "")}`; // "Tea · Black", not "Tea · Black tea"
const light = (src) => src.replace(".webp", "_s.webp"); // every large picture has a light copy beside it
const media = (p, lazy = true) =>
  p.photo
    ? `<img src="${p.photo}" srcset="${light(p.photo)} 1000w, ${p.photo} 2000w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 56vw, 40vw" alt="${p.desc}" width="1600" height="900"${lazy ? ' loading="lazy"' : ""}>`
    : `<img src="${light(p.img)}" alt="${p.desc}" width="${p.w}" height="1000"${lazy ? ' loading="lazy"' : ""}>`;
const pack = (p) =>
  p.line !== "gifts" && !p.photo ? `assets/img/pack_${p.id}.webp?v=24` : "";
const packWord = (p) => (p.line === "beans" ? "pouch" : "tube");
// A card's colour: its own, or (the drip bags, a photo card) that of the one it is named after.
const ground = (p) =>
  (p.ground ? p : byId[p.id.split("-")[0]] || p).ground || "transparent";
const facts = (p) =>
  `<ul class="facts">${p.place ? `<li>${icon("origin")}${p.place}</li><li>${icon("altitude")}${p.alt}</li>` : ""}<li>${icon(p.line === "gifts" ? "gift" : "weight")}${p.size}</li></ul>`;
// The faces a card carries, each a link to that one of the seven: its own, the one it is named after (the drip bags), or the ones a gift lists.
const faces = (p) => {
  const f = (p.faces || [p.id.split("-")[0]])
    .map((id) => byId[id])
    .filter((c) => c && c.spot);
  return f.length
    ? `<span class="faces">${f.map((c) => `<a class="face" href="#who-${c.id}" data-cast="${c.id}" aria-label="Meet ${c.name}" title="Meet ${c.name}"><img src="${c.spot}" alt="" width="320" height="320" loading="lazy"></a>`).join("")}</span>`
    : "";
};
// Tasting notes on a card: each note stays whole, and the dot between two notes never starts or ends a line (styles.css clips it).
const tastes = (p) =>
  `<div class="notes"><span>Tastes of</span><ul>${p.notes
    .split(" · ")
    .map((n) => `<li>${n}</li>`)
    .join("")}</ul></div>`;
const buy = (p, cls = "") =>
  `<div class="buy"><span class="price">${priceOf(p)}</span><button class="btn btn--sm ${cls}" type="button" ${p.choose ? `data-open="${p.id}">Fill the box` : `data-add="${p.id}">Add to bag`}</button></div>`;

/* ---------- Render ---------- */
const item = (p, i) => `
  <article class="item reveal" data-card="${p.id}" style="--i:${i % 2}" aria-label="${p.name}, ${p.kind}">
    <button class="item__stage${p.photo ? " item__stage--photo" : ""}" type="button" data-open="${p.id}" style="--ground:${ground(p)}" aria-label="View ${p.name}, ${p.kind}">
      <span class="item__name${p.name.length > 12 ? " item__name--long" : ""}">${p.name}${mark(p)}</span>
      ${media(p)}
      ${pack(p) ? `<img class="item__pack" src="${pack(p)}" alt="" width="1600" height="2000" loading="lazy">` : ""}
    </button>
    <div class="who-row">${faces(p)}<p class="label item__type">${p.kind}</p></div>
    <p class="item__mood">${p.mood}</p>
    ${p.notes ? tastes(p) : ""}
    ${facts(p)}
    <div class="item__buy"><span class="price">${money(p.price)}</span><button class="btn" type="button" data-add="${p.id}">Add to bag</button></div>
  </article>`;
for (const line of ["beans", "leaves"])
  $(`#grid-${line}`).innerHTML = PRODUCTS.filter(
    (p) => p.line === line && !p.set,
  )
    .map(item)
    .join("");
for (const p of PRODUCTS.filter((p) => p.set))
  $(`#set-${p.line}`).innerHTML = `
  <p class="label">${p.kind}</p>
  <h3 class="title"><button type="button" data-open="${p.id}">${p.name}</button></h3>
  ${buy(p, "btn--paper")}`;

$("#gift-grid").innerHTML = PRODUCTS.filter((p) => p.line === "gifts")
  .map(
    (p, i) => `
  <article class="gift reveal" data-card="${p.id}" data-id="${p.id}" style="--i:${i}">
    <button class="gift__img" type="button" data-open="${p.id}" aria-label="View ${p.name}">${media(p)}</button>
    <div class="gift__body">
      <p class="label">${p.kind}</p>
      <h3 class="title">${p.name}</h3>
      <p>${p.story}</p>
      ${faces(p)}
      ${buy(p)}
    </div>
  </article>`,
  )
  .join("");

const cast = PRODUCTS.filter((p) => p.spot);
const stand = (p) =>
  `assets/cast/stand_${p.id === "muuiya" ? "muuiya_laliguras" : p.id}.webp?v=4`; // the same drawing, on the height the floor is set for
$("#strip").innerHTML = cast
  .map(
    (p) => `
  <article class="who" id="who-${p.id}" style="--ground:${p.ground}" data-who="${p.id}">
    <button class="who__tab" type="button" data-cast="${p.id}" aria-expanded="false" aria-label="${p.name}, ${fullKind(p)}">
      ${mark(p)}<span class="who__name">${p.name}</span><img src="${p.spot}" alt="" width="320" height="320" loading="lazy">
    </button>
    <div class="who__open" tabindex="-1">
      <span class="who__stand fig--${p.id}" style="--ar:${p.w / 1000}"><img class="who__fig" src="${stand(p)}" srcset="${light(stand(p))} ${Math.round(p.w * 0.9)}w, ${stand(p)} ${Math.round(p.w * 1.8)}w" sizes="(max-width: 1023px) calc(48vh * ${p.w / 1000}), calc(80vh * ${p.w / 1000})" alt="${p.desc}" width="${p.w}" height="${p.id === "kala" ? 965 : 1050}" loading="lazy"></span>
      <div class="who__info">
        <p class="label">${mark(p)}${fullKind(p)}</p>
        <h3 class="display">${p.name}</h3>
        <p class="mood">${p.mood}</p>
        ${p.notes ? `<p class="notes"><span>Tastes of</span> ${p.notes}</p>` : ""}
        <p class="lead">${p.story}</p>
        ${facts(p)}
        ${buy(p)}
      </div>
    </div>
  </article>`,
  )
  .join("");

$$(".goods .reveal, #gift-grid .reveal").forEach((el) => io.observe(el)); // rendered after site.js looked for reveals

/* ---------- Gift finder: who is it for? ---------- */
const FOR = {
  family: {
    id: "gift-hero",
    line: "All seven on the lid, and the one you choose inside.",
  },
  friend: {
    id: "tasting-set",
    line: "Seven tubes, one of every lot. Let them find their favourite.",
  },
  far: {
    id: "gift-house",
    line: "The hills, sent whole. It arrives sealed, with your words inside.",
  },
  me: {
    id: "ani",
    line: "Good choice. Our highest tea, picked in spring at 1,850 metres.",
  },
};
function showFor(key) {
  const f = FOR[key],
    p = byId[f.id];
  $$("#finder-who button").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.for === key),
  );
  // The answer is words and a button; the picture is the matching card below, which is marked
  $("#finder-out").innerHTML = `
    <p class="finder__line">${f.line}</p>
    <div class="finder__pick">
      <div class="who-row">${faces(p)}<p class="label">${p.kind}</p></div>
      <h3 class="title"><button type="button" data-open="${p.id}">${p.name}</button></h3>
      ${buy(p)}
    </div>`;
  $$("#gift-grid .gift").forEach((g) =>
    g.classList.toggle("is-pick", g.dataset.id === p.id),
  );
}
showFor("family");

function showCast(id) {
  $$("#strip .who").forEach((w) => {
    const on = w.dataset.who === id;
    w.classList.toggle("is-on", on);
    $(".who__tab", w).setAttribute("aria-expanded", on);
  });
}
showCast("maruni");

/* ---------- Index: the picture follows the word you are on ---------- */

/* ---------- Bag (kept in this browser until the order is paid) ---------- */
let bag = loadBag();
function loadBag() {
  try {
    return JSON.parse(localStorage.getItem("lh-bag")) || {};
  } catch {
    return {};
  }
}
function saveBag() {
  try {
    localStorage.setItem("lh-bag", JSON.stringify(bag));
  } catch {
    /* private mode: bag lasts for this visit */
  }
}
const count = () => Object.values(bag).reduce((a, b) => a + b, 0);
const subtotal = (b = bag) =>
  Object.entries(b).reduce(
    (s, [id, q]) => s + (FOR_SALE[id] ? FOR_SALE[id].price * q : 0),
    0,
  );
console.assert(
  subtotal({ jhakri: 2, ani: 1, gone: 3 }) ===
    2 * byId.jhakri.price + byId.ani.price,
  "bag subtotal",
);

function setQty(id, q) {
  q = Math.max(0, Math.min(20, Math.floor(q) || 0));
  if (q && FOR_SALE[id]) bag[id] = q;
  else delete bag[id];
  saveBag();
  renderBag();
}
function add(id, q = 1) {
  setQty(id, (bag[id] || 0) + q);
  toast(`${FOR_SALE[id].name} is in your bag.`);
  const b = $(".nav__bag");
  b.classList.remove("bump");
  void b.offsetWidth;
  b.classList.add("bump");
}
function renderBag() {
  for (const id in bag) if (!FOR_SALE[id]) delete bag[id]; // drop items no longer sold
  const n = count();
  $$(".bag-count").forEach((el) => (el.textContent = n));
  $(".nav__bag").setAttribute(
    "aria-label",
    `Bag, ${n} item${n === 1 ? "" : "s"}`,
  );
  $("#bag-list").innerHTML = Object.entries(bag)
    .map(([id, q]) => {
      const p = FOR_SALE[id];
      return `
    <li class="line-item">
      <img src="${p.spot || p.photo}" alt="" width="72" height="72"${p.spot ? ' class="is-spot"' : ""}>
      <div>
        <p class="line-item__name">${p.name}</p>
        <p class="note">${p.kind} · ${p.size}</p>
        <div class="qty"><button type="button" data-qty="-1" data-id="${id}" aria-label="One less ${p.name}">−</button><output aria-label="Quantity">${q}</output><button type="button" data-qty="1" data-id="${id}" aria-label="One more ${p.name}">+</button></div>
      </div>
      <div class="line-item__end"><p>${money(p.price * q)}</p><button class="link" type="button" data-remove="${id}">Remove</button></div>
    </li>`;
    })
    .join("");
  $("#bag-empty").hidden = n > 0;
  $("#bag-foot").hidden = n === 0;
  $("#bag-sub").textContent = money(subtotal());
  renderTotal();
}
// Delivery: the buyer picks the area, and sees the whole total before paying
$("#areas").innerHTML =
  '<legend class="label">Deliver to</legend>' +
  Object.entries(DELIVERY)
    .map(
      ([id, a]) =>
        `<label class="pay__opt"><input type="radio" name="area" value="${id}" required><span>${a.name}</span><span class="price">${money(a.price)}</span></label>`,
    )
    .join("");
$("#bag-delivery").textContent =
  `Delivery is ${money(DELIVERY.valley.price)} in the Kathmandu Valley and ${money(DELIVERY.outside.price)} outside it.`;
function renderTotal() {
  const area = DELIVERY[new FormData($("#checkout")).get("area")];
  $("#co-bag").textContent = money(subtotal());
  $("#co-delivery").textContent = area ? money(area.price) : "Choose where to";
  $("#co-sub").textContent = money(subtotal() + (area ? area.price : 0));
}
$("#areas").addEventListener("change", renderTotal);
renderBag();

function step(name) {
  $$("#bag [data-step]").forEach((s) => (s.hidden = s.dataset.step !== name));
  $("#bag-title").textContent = {
    bag: "Your bag",
    checkout: "Checkout",
    done: "Your order",
  }[name];
  $(`#bag [data-step="${name}"]`).scrollTop = 0;
}
function openBag(name = "bag") {
  step(name);
  $("#quick").close();
  if (!$("#bag").open) $("#bag").showModal();
}

/* ---------- Checkout preview: payment will be connected after the gateway is configured ---------- */
function renderMethods() {
  $("#pay-methods").hidden = true;
  $("#co-how").hidden = true;
  $("#co-off").hidden = false;
  $("#co-test").hidden = true;
  $('#checkout [type="submit"]').disabled = true;
}
renderMethods();

$("#checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#co-off").hidden = false;
});
// Back from the payment page with the browser's Back button: the page returns as it was left, so the button is woken up
addEventListener("pageshow", (e) => {
  if (e.persisted) {
    $('#checkout [type="submit"]').textContent = "Pay now";
    renderMethods();
  }
});
$("#is-gift").addEventListener("change", (e) => {
  $(".gift-note").hidden = !e.target.checked;
});
$('#checkout [name="message"]').addEventListener("input", (e) => {
  $("#msg-count").textContent =
    `${e.target.value.length} / ${e.target.maxLength}`;
});

// Back from eSewa or Khalti: the server has already asked the provider, and tells us the result in ?pay=
(function payResult() {
  const q = new URLSearchParams(location.search),
    status = q.get("pay");
  if (!status) return;
  const id = `<span class="key">${(q.get("order") || "").replace(/[^\w-]/g, "")}</span>`; // never broken over two lines
  history.replaceState(null, "", location.pathname);
  const notice = $("#bag-notice");
  if (status === "paid") {
    bag = {};
    saveBag();
    renderBag();
    $("#done-title").textContent = "Thank you.";
    $("#done-text").innerHTML =
      `Payment received for order ${id}. Keep this number if you write to us about delivery.`;
    return openBag("done");
  }
  if (status === "checking") {
    $("#done-title").textContent = "Almost there.";
    $("#done-text").innerHTML =
      `Your payment for order ${id} is still being confirmed. If money left your account, keep this number and write to ${CONTACT}.`;
    return openBag("done");
  }
  notice.textContent =
    status === "cancelled"
      ? "Payment was cancelled. Your bag is still here."
      : "The payment did not go through. Your bag is still here; please try again.";
  notice.hidden = false;
  openBag("bag");
})();

/* ---------- Quick view ---------- */
// A set the buyer fills asks who goes in. Nobody is chosen for them.
const inside = (p) => `
      <fieldset class="inside"><legend>Who goes inside?</legend>
        <div class="inside__row">${p.faces
          .map((id) => byId[id])
          .map(
            (c) =>
              `<label><input type="radio" name="inside" value="${c.id}" required><img src="${c.spot}" alt="" width="320" height="320"><span>${c.name}</span></label>`,
          )
          .join("")}</div>
        <p class="note" id="inside-say" aria-live="polite">Three coffees and four teas. Shown here with Muuiya.</p>
      </fieldset>`;
$("#quick").addEventListener("change", (e) => {
  if (e.target.name === "inside") {
    const c = byId[e.target.value];
    $("#inside-say").textContent = `${c.kind}. ${c.mood}`;
    $("#quick .price").textContent = money(
      FOR_SALE[`${$("#quick [data-add]").dataset.add}:${c.id}`].price,
    );
  }
});
function openQuick(id) {
  const p = byId[id];
  $("#quick-body").innerHTML = `
    <div class="quick__stage${p.photo || pack(p) ? " is-photo" : ""}" style="--ground:${p.ground || "var(--lh-paper)"}">
      ${pack(p) ? `<img src="${pack(p)}" alt="The ${p.name} ${packWord(p)} as it arrives" width="1600" height="2000">` : ""}
      ${media(p, false).replace("<img ", pack(p) ? "<img hidden " : "<img ")}
      ${pack(p) ? `<div class="quick__views" role="group" aria-label="Pictures"><button type="button" data-view="pack" aria-pressed="true">The ${packWord(p)}</button><button type="button" data-view="one" aria-pressed="false">${p.name}</button></div>` : ""}
    </div>
    <div class="quick__info">
      <p class="label">${fullKind(p)}</p>
      <h2 id="quick-title" class="h1">${p.name}</h2>
      ${p.mood ? `<p class="mood">${p.mood}</p>` : ""}
      ${p.notes ? `<p class="notes"><span>Tastes of</span> ${p.notes}</p>` : ""}
      <p class="lead">${p.story}</p>
      ${p.choose ? inside(p) : facts(p)}
      <p class="price price--lg" aria-live="polite">${priceOf(p)}</p>
      <div class="qty-row">
        <div class="qty"><button type="button" data-qty="-1" aria-label="One less">−</button><input id="qty" type="number" inputmode="numeric" min="1" max="20" value="1" aria-label="Quantity"><button type="button" data-qty="1" aria-label="One more">+</button></div>
        <button class="btn" type="button" data-add="${p.id}">Add to bag</button>
      </div>
    </div>`;
  $("#quick").showModal();
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.innerHTML = `<span>${msg}</span><button class="link" type="button" data-bag-open>View bag</button>`;
  t.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("is-on"), 3600);
}

/* ---------- Hero: on a pointer, the figure you rest on says what it is and can go straight in the bag ---------- */
const heroCard = $("#hero-card");
if (heroCard && matchMedia("(hover: hover)").matches) {
  let away;
  const hide = () => {
    away = setTimeout(() => {
      heroCard.hidden = true;
    }, 200);
  };
  const show = (fig) => {
    clearTimeout(away);
    const p = byId[fig.dataset.open],
      hero = $(".hero").getBoundingClientRect(),
      r = fig.getBoundingClientRect();
    heroCard.innerHTML = `<p class="label">${fullKind(p)}</p><h3>${p.name}</h3>${p.notes ? `<p class="hero__card-notes">${p.notes}</p>` : ""}<div class="hero__card-buy"><span class="price">${money(p.price)}</span><button class="btn btn--sm" type="button" data-add="${p.id}">Add to bag</button></div>`;
    heroCard.hidden = false;
    const w = heroCard.offsetWidth,
      h = heroCard.offsetHeight;
    heroCard.style.left =
      Math.max(
        12,
        Math.min(hero.width - w - 12, r.left - hero.left + r.width / 2 - w / 2),
      ) + "px";
    heroCard.style.top =
      Math.max(12, 76 - hero.top, r.top - hero.top - h - 8) + "px"; // never under the menu bar
  };
  $$(".hero .fig").forEach((f) => {
    f.addEventListener("pointerenter", () => show(f));
    f.addEventListener("focus", () => show(f));
    f.addEventListener("pointerleave", hide);
    f.addEventListener("blur", hide);
  });
  heroCard.addEventListener("pointerenter", () => clearTimeout(away));
  heroCard.addEventListener("pointerleave", hide);
}

/* ---------- Hero on phones: the scene is wider than the screen. It glides on its own, and a finger can move it; after a swipe it rests a moment, then carries on the way it was sent.
   The glide is one browser animation. Nudging the strip from a script laid the whole page out 60 times a second, even with the hero off screen. ---------- */
const pan = $(".hero__pan");
if (pan) {
  const scene = $(".hero__scene", pan),
    room = () => pan.scrollWidth - pan.clientWidth - 1;
  let dir = 1,
    glide = null,
    timer,
    down = false,
    drag = null,
    dragged = 0,
    seen = true,
    was = 0;
  const go = () => {
    if (reduce || glide || down || drag || !seen || room() < 4) return;
    let to = dir > 0 ? room() : 0;
    if (Math.abs(to - pan.scrollLeft) < 1) {
      dir = -dir;
      to = dir > 0 ? room() : 0;
    }
    const by = pan.scrollLeft - to;
    glide = scene.animate(
      { transform: ["translateX(0)", `translateX(${by}px)`] },
      { duration: Math.abs(by) / 0.014, fill: "forwards" },
    ); // 14px a second
    glide.onfinish = () => {
      settle();
      go();
    };
  };
  // hands the glide's place over to the strip, so a finger starts from exactly what it sees
  const settle = () => {
    if (!glide) return;
    const x =
      pan.scrollLeft - new DOMMatrix(getComputedStyle(scene).transform).e;
    glide.cancel();
    glide = null;
    pan.scrollLeft = was = x;
  };
  const rest = (ms = 1400) => {
    clearTimeout(timer);
    timer = setTimeout(go, ms);
  };
  const hold = () => {
    settle();
    rest();
  };
  const centre = () => {
    settle();
    pan.scrollLeft = was = room() / 2;
    rest(2500);
  };
  centre();
  addEventListener("load", centre);
  let panW = innerWidth;
  addEventListener("resize", () => {
    if (innerWidth !== panW) {
      panW = innerWidth;
      centre();
    }
  }); // phones fire resize when the address bar hides: only a new width re-centres
  pan.addEventListener(
    "scroll",
    () => {
      if (glide) return;
      const s = pan.scrollLeft;
      if (Math.abs(s - was) > 1) dir = s > was ? 1 : -1;
      was = s;
      rest();
    },
    { passive: true },
  ); // a swipe, or its last bit of speed: wait until it is still, then go on the same way
  new IntersectionObserver((es) => {
    seen = es.at(-1).isIntersecting;
    seen ? rest() : settle();
  }).observe(pan);
  ["pointerdown", "wheel"].forEach((ev) =>
    pan.addEventListener(ev, hold, { passive: true }),
  );
  addEventListener(
    "scroll",
    () => {
      if (seen) hold();
    },
    { passive: true },
  ); // it holds still while the page is being scrolled
  pan.addEventListener(
    "touchstart",
    () => {
      down = true;
      settle();
    },
    { passive: true },
  );
  ["touchend", "touchcancel"].forEach((ev) =>
    pan.addEventListener(
      ev,
      (e) => {
        down = e.touches.length > 0;
        rest();
      },
      { passive: true },
    ),
  );
  pan.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && room() > 4)
      drag = { x: e.clientX, left: pan.scrollLeft };
  });
  const drop = () => {
    if (drag) rest();
    drag = null;
    pan.classList.remove("is-dragging");
  };
  pan.addEventListener("dragstart", (e) => e.preventDefault()); // or the browser picks the picture up as a file to drag, cancels the pointer, and the strip sticks
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (!e.buttons) return drop(); // the button came up somewhere we did not hear it
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 4) {
      dragged = performance.now();
      pan.classList.add("is-dragging");
    }
    pan.scrollLeft = drag.left - dx;
    hold();
  });
  addEventListener("pointerup", drop);
  addEventListener("pointercancel", drop);
  pan.addEventListener(
    "click",
    (e) => {
      if (performance.now() - dragged < 300) {
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true,
  );
}

/* ---------- Holiday note: a torn sheet of lokta over the hero ----------
   It comes each time someone lands on the hero, a refresh too, and leaves when they scroll on.
   "Walk the hills first" or opening the set puts it away for this visit; the cross puts it away for the season */
{
  const wish = $("#wish"),
    KEY = "lh-wish-2026"; // LAST_DAY is set in index.html
  const seen = () => {
    try {
      return localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const away = (how) => {
    if (wish.hidden) return;
    try {
      if (how)
        (how === "never" ? localStorage : sessionStorage).setItem(KEY, "1");
    } catch {
      /* private mode: it may show again */
    }
    wish.classList.add("is-going");
    setTimeout(() => {
      wish.hidden = true;
    }, 400);
  };
  let onHero = false;
  if (Date.now() <= LAST_DAY && !seen())
    new IntersectionObserver(
      ([en], o) => {
        onHero = en.isIntersecting;
        if (!onHero) {
          if (!wish.hidden) {
            away();
            o.disconnect();
          }
          return;
        }
        setTimeout(() => {
          if (onHero && !$("dialog[open]")) wish.hidden = false;
        }, 300);
      },
      { rootMargin: "-45% 0px 0px" },
    ).observe($(".hero"));
  wish.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) away(b.dataset.wish || "later");
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("dialog[open]")) away("later");
  });
}

$("#bar .x").addEventListener("click", () => {
  $("#bar").hidden = true;
  try {
    localStorage.setItem("lh-bar-2026", "1");
  } catch {
    /* private mode: it comes back next time */
  }
});

/* ---------- One click handler for the whole page ---------- */
document.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-add],button[data-open],[data-cast],[data-for],[data-bag-open],[data-close],[data-step-to],[data-qty],[data-remove],[data-view],[data-card]",
  );
  if (!t) return;
  const d = t.dataset;
  if (d.view) {
    // quick view: the pack, or the one it is named for
    const st = t.closest(".quick__stage"),
      [pk, fig] = $$("img", st),
      isPack = d.view === "pack";
    pk.hidden = !isPack;
    fig.hidden = isPack;
    st.classList.toggle("is-photo", isPack);
    $$("[data-view]", st).forEach((b) =>
      b.setAttribute("aria-pressed", b === t),
    );
  }
  if (d.cast) {
    const w = t.closest(".who"),
      y = w && t.getBoundingClientRect().top;
    showCast(d.cast);
    if (w) {
      // chosen in the strip: its tab hides, so the keyboard moves to what opened; on narrow screens the panel above has just closed, so hold the place, then bring the new one to the top
      $(".who__open", w).focus({ preventScroll: true });
      if (innerWidth < 1024) {
        scrollBy({
          top: w.getBoundingClientRect().top - y,
          behavior: "instant",
        });
        w.scrollIntoView();
      }
    }
  }
  if (d.for) showFor(d.for);
  if (d.open) openQuick(d.open);
  if (d.card && getSelection().isCollapsed) openQuick(d.card); // anywhere on a card opens it, unless words were being selected; its buttons and faces answer first
  if (d.remove) setQty(d.remove, 0);
  if (d.qty && d.id) setQty(d.id, (bag[d.id] || 0) + +d.qty);
  else if (d.qty) {
    const q = $("#qty");
    q.value = Math.max(1, Math.min(20, (+q.value || 1) + +d.qty));
  }
  if (d.add) {
    const inQuick = t.closest("#quick"),
      who = inQuick && $('[name="inside"]', inQuick);
    if (who && !who.reportValidity()) return;
    add(
      who ? `${d.add}:${$('[name="inside"]:checked', inQuick).value}` : d.add,
      inQuick ? Math.max(1, Math.min(20, +$("#qty").value || 1)) : 1,
    );
    if (inQuick) $("#quick").close();
  }
  if (d.bagOpen !== undefined) openBag();
  if (d.stepTo) {
    $("#bag-notice").hidden = true;
    step(d.stepTo);
  }
  if (d.close !== undefined) t.closest("dialog").close();
});

// Close a dialog when its backdrop is clicked (keyboard clicks target the button, never the dialog).
$$("dialog").forEach((dlg) =>
  dlg.addEventListener("click", (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dlg.close();
  }),
);
// Nav shows where you are: the section crossing the middle of the screen.
let here = null;
function markHere(id) {
  here = id;
  $$(".nav__links a").forEach((a) => {
    const on = !!id && a.getAttribute("href") === `#${id}`;
    a.classList.toggle("is-here", on);
    if (on) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
const spy = new IntersectionObserver(
  (es) =>
    es.forEach((en) => {
      if (en.isIntersecting) markHere(en.target.id);
      else if (here === en.target.id) markHere(null);
    }),
  { rootMargin: "-45% 0px -50% 0px" },
);
["coffee", "tea", "gifts", "corporate"].forEach((id) =>
  spy.observe(document.getElementById(id)),
);

// A link from another page opens the bag (index.html#bag) or one of the seven (index.html#who-kala)
if (location.hash === "#bag") openBag();
if (location.hash.startsWith("#who-") && $(location.hash))
  showCast(location.hash.slice(5));
