import { PRODUCTS } from "../../services/catalog.js";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ line }) {
  return (
    <>
      {PRODUCTS.filter((p) => p.line === line && !p.set).map((p, i) => (
        <ProductCard key={p.id} p={p} i={i} />
      ))}
    </>
  );
}
