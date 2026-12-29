// One price list for the page (app.js) and the payment server (server.js), so they can never disagree.
// The server charges these prices, whatever the browser sends.
// shortcut: prices (NPR) and pack sizes are placeholders; set the real ones before launch.
const PRODUCTS = [
  {
    id: "jhakri",
    line: "beans",
    name: "Jhakri",
    kind: "Dark roast",
    place: "Gulmi",
    alt: "1,350 m",
    size: "250 g",
    price: 1450,
    ground: "#B4B3B5",
    img: "assets/cast/jhakri.webp?v=14",
    w: 472,
    spot: "assets/spot/jhakri.webp?v=14",
    desc: "Jhakri, a shaman, with his drum",
    story:
      "The shaman who keeps the old rhythms. His drum sets the pace of the night, and his coffee is the deepest of the three.",
  },
  {
    id: "maruni",
    line: "beans",
    name: "Maruni",
    kind: "Medium roast",
    place: "Syangja",
    alt: "1,300 m",
    size: "250 g",
    price: 1450,
    ground: "#EBD2A9",
    img: "assets/cast/maruni.webp?v=14",
    w: 815,
    spot: "assets/spot/maruni.webp?v=14",
    desc: "Maruni, a festival dancer, mid-spin",
    story:
      "The dancer of the hill festivals, mid-spin, oil lamps at his feet. Round and warm, like a festival evening.",
  },
  {
    id: "muuiya",
    line: "beans",
    name: "Muuiya",
    kind: "Light roast",
    place: "Gulmi",
    alt: "1,450 m",
    size: "250 g",
    price: 1550,
    ground: "#EFDBD3",
    img: "assets/cast/muuiya.webp?v=14",
    w: 758,
    spot: "assets/spot/muuiya.webp?v=14",
    desc: "Muuiya holding out laligurans",
    story:
      "A hill-village word of love for a daughter. She holds out laligurans, bright as a morning in bloom.",
  },
  {
    id: "muuiya-drip",
    line: "beans",
    name: "Muuiya drip bags",
    kind: "Light roast, box of ten",
    place: "Gulmi",
    alt: "1,450 m",
    size: "10 × 12 g",
    price: 950,
    photo: "assets/img/carton.webp?v=13",
    desc: "A drip carton of ten with Muuiya on the front",
    story:
      "Morning coffee, measured. Ten drip sachets of Muuiya light roast, the same figure on every one.",
  },
  {
    id: "raani",
    line: "leaves",
    name: "Raani",
    kind: "Black tea",
    place: "Ilam",
    alt: "1,700 m",
    size: "100 g",
    price: 1200,
    ground: "#B4BAAE",
    img: "assets/cast/raani.webp?v=14",
    w: 370,
    spot: "assets/spot/raani.webp?v=14",
    desc: "Raani in a dark green sari with a woven shawl",
    story:
      "Dark green sari, woven shawl, hibiscus in her hair. Proud and steady, like a first-flush Ilam black.",
  },
  {
    id: "ani",
    line: "leaves",
    name: "Ani",
    kind: "White tea",
    place: "Ilam",
    alt: "1,850 m",
    size: "50 g",
    price: 2200,
    ground: "#DBDDDA",
    img: "assets/cast/ani.webp?v=14",
    w: 842,
    spot: "assets/spot/ani.webp?v=14",
    desc: "Ani, a nun, seated with her tea and prayer beads",
    story:
      "A nun at rest with her tea and her prayer beads. Quiet and clear, picked in spring.",
  },
  {
    id: "kala",
    line: "leaves",
    name: "Kala",
    kind: "Oolong",
    place: "Dhankuta",
    alt: "1,650 m",
    size: "100 g",
    price: 1800,
    ground: "#DEC3AE",
    img: "assets/cast/kala.webp?v=14",
    w: 1061,
    spot: "assets/spot/kala.webp?v=14",
    desc: "Kala rolling tea leaves on a bamboo tray",
    story:
      "She rolls leaves by hand on a bamboo tray, from fresh leaf to tight pearls. Craft you can taste.",
  },
  {
    id: "vaidya",
    line: "leaves",
    name: "Vaidya",
    kind: "Herbal",
    place: "Panchthar",
    alt: "1,500 m",
    size: "50 g",
    price: 950,
    ground: "#D3D6C4",
    img: "assets/cast/vaidya.webp?v=14",
    w: 581,
    spot: "assets/spot/vaidya.webp?v=14",
    desc: "Vaidya, a herbal healer, with a basket of leaves",
    story:
      "The herbal healer, his basket full of leaves, berries and chamomile. Calm and kind, from the forest edge.",
  },
  // The boxed sets (set: true) are sold beside their picture at the top of the coffee and tea shelves. Their price is what is inside, at shop prices, with the box free (confirmed 2026-12-25).
  {
    id: "coffee-box",
    set: true,
    line: "beans",
    name: "Coffee gift box",
    kind: "All three pouches",
    size: "3 × 250 g",
    price: 4450,
    photo: "assets/img/shelf.webp?v=23",
    desc: "An open red gift box with three folded paper pouches of coffee, Jhakri, Maruni and Muuiya, its illustrated lid standing behind it",
    story:
      "Jhakri, Maruni and Muuiya together. Dark, medium and light, each in a pouch of its own colour, with the hills on the lid.",
  },
  {
    id: "tea-box",
    set: true,
    line: "leaves",
    name: "Tea gift box",
    kind: "All four tubes",
    size: "2 × 100 g, 2 × 50 g",
    price: 6150,
    photo: "assets/img/canisters.webp?v=23",
    desc: "An open red gift box with four paper tubes of tea, Raani, Ani, Kala and Vaidya, its illustrated lid standing behind it",
    story:
      "Raani, Ani, Kala and Vaidya together. Black, white, oolong and herbal, each in a tube of its own colour, with the hills on the lid.",
  },
  {
    id: "tasting-set",
    line: "gifts",
    name: "Tasting set",
    kind: "Seven glass tubes",
    size: "7 tubes",
    price: 6500,
    faces: ["jhakri", "maruni", "muuiya", "raani", "ani", "kala", "vaidya"],
    photo: "assets/img/tubeset.webp?v=22",
    desc: "A hand lifts one glass tube from a red box of seven, its illustrated lid standing behind it",
    story:
      "Seven tubes, one for each of the seven. Coffee or tea inside, a printed band on each, and all seven together on the lid.",
  },
  {
    id: "gift-hero",
    line: "gifts",
    name: "Gift set, hero edition",
    kind: "Yours to fill",
    choose: true,
    size: "Gift box",
    price: 3250,
    faces: ["jhakri", "maruni", "muuiya", "raani", "ani", "kala", "vaidya"],
    photo: "assets/img/giftsethero.webp?v=16",
    desc: "An open red gift box with a tea tin and a pouch of Muuiya, its lid printed with the hills and all seven characters",
    story:
      "All seven on the lid, with the hills printed edge to edge. Inside, the tin and the coffee or tea you choose.",
  },
  {
    id: "gift-house",
    line: "gifts",
    name: "Gift set, classic edition",
    kind: "Yours to fill",
    choose: true,
    size: "Gift box",
    price: 2650,
    faces: ["jhakri", "maruni", "muuiya", "raani", "ani", "kala", "vaidya"],
    photo: "assets/img/giftset.webp?v=16",
    desc: "An open red gift box with a tea tin and a pouch of Muuiya, seen from above, its plain red lid beside it",
    story:
      "The quiet edition. The tin in silver on ink and the coffee or tea you choose, under a plain red lid.",
  },
];
// How each one feels, in a line. Shown on the shop cards; kept to the character each lot has in the brand guide.
const MOODS = {
  jhakri: "Deep and steady. The darkest of the three.",
  maruni: "Round and warm. A festival evening, roasted.",
  muuiya: "Bright and tender. Our highest coffee.",
  "muuiya-drip": "The same brightness, ten cups at a time.",
  raani: "Proud and steady. An Ilam black with a straight back.",
  ani: "Quiet and clear. Picked in spring, nothing added.",
  kala: "Rolled by hand, leaf by leaf, into tight pearls.",
  vaidya: "Calm and kind. Gathered at the forest edge.",
};
// CONFIRM: tasting notes are drafts written from the roast and tea type, not from a cupping. Replace with the real notes before launch.
const NOTES = {
  jhakri: "Dark cocoa · roasted nut · molasses",
  maruni: "Caramel · almond · orange peel",
  muuiya: "Honey · citrus · jasmine",
  "muuiya-drip": "Honey · citrus · jasmine",
  raani: "Muscatel · apricot · honey",
  ani: "White peach · fresh hay · light honey",
  kala: "Orchid · toasted grain · cream",
  vaidya: "Chamomile · wild berry · fresh herb",
};
PRODUCTS.forEach((p) => {
  p.mood = MOODS[p.id] || "";
  p.notes = NOTES[p.id] || "";
});
// What can go in a bag, by its bag key. A set the buyer fills (choose: true) is sold once for each of the seven, as 'gift-hero:kala'. Its own price covers the box and the tin; what goes inside is added at its shop price.
const FOR_SALE = Object.fromEntries(
  PRODUCTS.flatMap((p) =>
    p.choose
      ? PRODUCTS.filter((c) => c.spot).map((c) => [
          `${p.id}:${c.id}`,
          {
            ...p,
            name: `${p.name}, with ${c.name}`,
            kind: `Tin and ${c.kind.toLowerCase()}`,
            price: p.price + c.price,
          },
        ])
      : [[p.id, p]],
  ),
);
// What delivery costs, by area, in NPR. The checkout page and the server both read it from here. CONFIRM: both prices are placeholders.
const DELIVERY = {
  valley: { name: "Kathmandu Valley", price: 150 },
  outside: { name: "Outside the Valley", price: 300 },
};
if (typeof module === "object")
  module.exports = Object.assign(PRODUCTS, { FOR_SALE, DELIVERY });
