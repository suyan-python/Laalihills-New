import { PRODUCTS } from "../../services/catalog.js";
import GiftCard from "./GiftCard.jsx";

export default function GiftGrid() {
  return (
    <>
      {PRODUCTS.filter((p) => p.line === "gifts").map((p, i) => (
        <GiftCard key={p.id} p={p} i={i} />
      ))}
    </>
  );
}
