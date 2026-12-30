import { FOR_SALE, light, money } from "../../services/catalog.js";
import { useBag } from "../../context/BagContext.jsx";

export default function BagLines() {
  const { bag, setQty } = useBag();
  return (
    <>
      {Object.entries(bag).map(([id, q]) => {
        const p = FOR_SALE[id];
        if (!p) return null;
        return (
          <li className="line-item" key={id}>
            <img
              src={p.spot || (p.photo ? light(p.photo) : light(p.img))}
              alt=""
              width="72"
              height="72"
              loading="lazy"
              decoding="async"
              className={p.spot ? "is-spot" : undefined}
            />
            <div>
              <p className="line-item__name">{p.name}</p>
              <p className="note">{`${p.kind} · ${p.size}`}</p>
              <div className="qty">
                <button type="button" onClick={() => setQty(id, q - 1)} aria-label={`One less ${p.name}`}>−</button>
                <output aria-label="Quantity">{q}</output>
                <button type="button" onClick={() => setQty(id, q + 1)} aria-label={`One more ${p.name}`}>+</button>
              </div>
            </div>
            <div className="line-item__end">
              <p>{money(p.price * q)}</p>
              <button className="link" type="button" onClick={() => setQty(id, 0)}>Remove</button>
            </div>
          </li>
        );
      })}
    </>
  );
}
