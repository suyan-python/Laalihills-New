// Display helpers over the shared catalog. The server uses the same price list.
import {
  PRODUCTS,
  FOR_SALE,
  DELIVERY,
  CURRENCY,
  CONTACT_EMAIL,
} from "../../../server/src/catalog.js";

export { PRODUCTS, FOR_SALE, DELIVERY, CURRENCY, CONTACT_EMAIL };

export const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
export const cast = PRODUCTS.filter((p) => p.spot);

export const money = (n) => `${CURRENCY} ${n.toLocaleString("en-IN")}`;
export const priceOf = (p) =>
  p.choose
    ? `From ${money(Math.min(...p.faces.map((id) => FOR_SALE[`${p.id}:${id}`].price)))}`
    : money(p.price);

export const markName = (p) => (p.line === "beans" ? "coffee" : "tea");
export const lineName = (p) => ({ beans: "Coffee", leaves: "Tea", gifts: "Gift" })[p.line];
export const fullKind = (p) =>
  `${lineName(p)} · ${p.kind.replace(/ tea$/, "")}`; // "Tea · Black", not "Tea · Black tea"
export const light = (src) => src.replace(".webp", "_s.webp"); // every large picture has a light copy beside it

export const mediaSrc = (p, lazy = true) =>
  p.photo
    ? {
        src: p.photo,
        srcSet: `${light(p.photo)} 1000w, ${p.photo} 2000w`,
        sizes: "(max-width: 599px) 80vw, (max-width: 1023px) 56vw, 40vw",
        alt: p.desc,
        width: 1600,
        height: 900,
        loading: lazy ? "lazy" : undefined,
        decoding: "async",
      }
    : {
        src: light(p.img),
        alt: p.desc,
        width: p.w,
        height: 1000,
        loading: lazy ? "lazy" : undefined,
        decoding: "async",
      };

export const packOf = (p) =>
  p.line !== "gifts" && !p.photo ? `/assets/img/pack_${p.id}.webp?v=24` : "";
export const packWord = (p) => (p.line === "beans" ? "pouch" : "tube");
// A card's colour: its own, or (the drip bags, a photo card) that of the one it is named after.
export const groundOf = (p) =>
  (p.ground ? p : byId[p.id.split("-")[0]] || p).ground || "transparent";
export const standOf = (p) =>
  `/assets/cast/stand_${p.id === "muuiya" ? "muuiya_laliguras" : p.id}.webp?v=4`;
// The faces a card carries, each a link to that one of the seven.
export const facesOf = (p) =>
  (p.faces || [p.id.split("-")[0]]).map((id) => byId[id]).filter((c) => c && c.spot);
