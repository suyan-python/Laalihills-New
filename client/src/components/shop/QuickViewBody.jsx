import { useState } from "react";
import { Icon } from "../ui/Icon.jsx";
import {
  byId,
  FOR_SALE,
  money,
  priceOf,
  fullKind,
  mediaSrc,
  packOf,
  packWord,
} from "../../services/catalog.js";
import { useBag } from "../../context/BagContext.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export default function QuickViewBody({ id }) {
  const p = byId[id];
  const { add } = useBag();
  const { closeQuick } = useShopUi();
  const [inside, setInside] = useState("");
  const [qty, setQty] = useState(1);
  const [view, setView] = useState("pack");
  if (!p) return null;

  const pack = packOf(p);
  const shownPrice = p.choose && inside
    ? money(FOR_SALE[`${p.id}:${inside}`].price)
    : priceOf(p);

  const changeQty = (d) => setQty((q) => Math.max(1, Math.min(20, q + d)));
  const addToBag = () => {
    if (p.choose && !inside) return;
    add(p.choose ? `${p.id}:${inside}` : p.id, qty);
    closeQuick();
  };

  return (
    <div className="quick__body" id="quick-body">
      <div className={`quick__stage${p.photo || pack ? " is-photo" : ""}`} style={{ "--ground": p.ground || "var(--lh-paper)" }}>
        {pack && (
          <img
            src={pack}
            alt={`The ${p.name} ${packWord(p)} as it arrives`}
            width="1600"
            height="2000"
            hidden={view !== "pack"}
          />
        )}
        <img {...mediaSrc(p, false)} hidden={Boolean(pack) && view === "pack"} />
        {pack && (
          <div className="quick__views" role="group" aria-label="Pictures">
            <button type="button" aria-pressed={view === "pack"} onClick={() => setView("pack")}>
              {`The ${packWord(p)}`}
            </button>
            <button type="button" aria-pressed={view !== "pack"} onClick={() => setView("one")}>
              {p.name}
            </button>
          </div>
        )}
      </div>
      <div className="quick__info">
        <p className="label">{fullKind(p)}</p>
        <h2 id="quick-title" className="h1">{p.name}</h2>
        {p.mood && <p className="mood">{p.mood}</p>}
        {p.notes && <p className="notes"><span>Tastes of</span>{` ${p.notes}`}</p>}
        <p className="lead">{p.story}</p>
        {p.choose ? (
          <fieldset className="inside">
            <legend>Who goes inside?</legend>
            <div className="inside__row">
              {p.faces.map((fid) => {
                const c = byId[fid];
                return (
                  <label key={fid}>
                    <input
                      type="radio"
                      name="inside"
                      value={fid}
                      required
                      checked={inside === fid}
                      onChange={() => setInside(fid)}
                    />
                    <img src={c.spot} alt="" width="320" height="320" />
                    <span>{c.name}</span>
                  </label>
                );
              })}
            </div>
            <p className="note" id="inside-say" aria-live="polite">
              {inside
                ? `${byId[inside].kind}. ${byId[inside].mood}`
                : "Three coffees and four teas. Shown here with Muuiya."}
            </p>
          </fieldset>
        ) : (
          <ul className="facts">
            {p.place && (
              <>
                <li><Icon name="origin" />{p.place}</li>
                <li><Icon name="altitude" />{p.alt}</li>
              </>
            )}
            <li><Icon name={p.line === "gifts" ? "gift" : "weight"} />{p.size}</li>
          </ul>
        )}
        <p className="price price--lg" aria-live="polite">{shownPrice}</p>
        <div className="qty-row">
          <div className="qty">
            <button type="button" onClick={() => changeQty(-1)} aria-label="One less">−</button>
            <input
              id="qty"
              type="number"
              inputMode="numeric"
              min="1"
              max="20"
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(20, +e.target.value || 1)))}
              aria-label="Quantity"
            />
            <button type="button" onClick={() => changeQty(1)} aria-label="One more">+</button>
          </div>
          <button
            className="btn"
            type="button"
            disabled={p.choose && !inside}
            onClick={addToBag}
          >
            Add to bag
          </button>
        </div>
      </div>
    </div>
  );
}
