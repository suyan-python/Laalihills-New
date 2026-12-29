import { priceOf, mediaSrc, facesOf } from "../../services/catalog.js";
import { useShopUi } from "../../context/ShopUiContext.jsx";
import { FOR } from "./FinderResult.jsx";

export default function GiftCard({ p, i }) {
  const { openQuick, finder } = useShopUi();
  const faces = facesOf(p);
  const pick = (FOR[finder] || FOR.family).id === p.id;

  return (
    <article
      className={`gift reveal${pick ? " is-pick" : ""}`}
      data-card={p.id}
      data-id={p.id}
      style={{ "--i": i }}
    >
      <button className="gift__img" type="button" onClick={() => openQuick(p.id)} aria-label={`View ${p.name}`}>
        <img {...mediaSrc(p)} />
      </button>
      <div className="gift__body">
        <p className="label">{p.kind}</p>
        <h3 className="title">{p.name}</h3>
        <p>{p.story}</p>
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
        <div className="buy">
          <span className="price">{priceOf(p)}</span>
          {p.choose ? (
            <button className="btn" type="button" onClick={() => openQuick(p.id)}>Fill the box</button>
          ) : (
            <button className="btn" type="button" data-add={p.id}>Add to bag</button>
          )}
        </div>
      </div>
    </article>
  );
}
