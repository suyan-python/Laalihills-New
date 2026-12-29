import { useEffect } from "react";
import { byId, priceOf, facesOf } from "../../services/catalog.js";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export const FOR = {
  family: { id: "gift-hero", line: "All seven on the lid, and the one you choose inside." },
  friend: { id: "tasting-set", line: "Seven tubes, one of every lot. Let them find their favourite." },
  far: { id: "gift-house", line: "The hills, sent whole. It arrives sealed, with your words inside." },
  me: { id: "ani", line: "Good choice. Our highest tea, picked in spring at 1,850 metres." },
};

export default function FinderResult() {
  const { finder, openQuick } = useShopUi();
  const f = FOR[finder] || FOR.family;
  const p = byId[f.id];
  const faces = facesOf(p);

  useEffect(() => {
    document.querySelectorAll("#gift-grid .gift").forEach((g) =>
      g.classList.toggle("is-pick", g.dataset.id === p.id),
    );
  }, [p.id]);

  return (
    <div className="finder__out" id="finder-out" aria-live="polite">
      <p className="finder__line">{f.line}</p>
      <div className="finder__pick">
        <div className="who-row">
          {faces.length > 0 && (
            <span className="faces">
              {faces.map((c) => (
                <a
                  key={c.id}
                  className="face"
                  href={`#who-${c.id}`}
                  data-cast={c.id}
                  aria-label={`Meet ${c.name}`}
                  title={`Meet ${c.name}`}
                >
                  <img src={c.spot} alt="" width="320" height="320" loading="lazy" />
                </a>
              ))}
            </span>
          )}
          <p className="label">{p.kind}</p>
        </div>
        <h3 className="title">
          <button type="button" onClick={() => openQuick(p.id)}>{p.name}</button>
        </h3>
        <div className="buy">
          <span className="price">{priceOf(p)}</span>
          {p.choose ? (
            <button className="btn" type="button" onClick={() => openQuick(p.id)}>Fill the box</button>
          ) : (
            <button className="btn" type="button" data-add={p.id}>Add to bag</button>
          )}
        </div>
      </div>
    </div>
  );
}
