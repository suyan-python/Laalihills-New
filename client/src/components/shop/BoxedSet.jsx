import { PRODUCTS, priceOf } from "../../services/catalog.js";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export default function BoxedSet({ line }) {
  const { openQuick } = useShopUi();
  const p = PRODUCTS.find((x) => x.set && x.line === line);
  if (!p) return null;
  return (
    <>
      <p className="label">{p.kind}</p>
      <h3 className="title">
        <button type="button" onClick={() => openQuick(p.id)}>{p.name}</button>
      </h3>
      <div className="buy">
        <span className="price">{priceOf(p)}</span>
        <button className="btn btn--paper" type="button" data-add={p.id}>Add to bag</button>
      </div>
    </>
  );
}
