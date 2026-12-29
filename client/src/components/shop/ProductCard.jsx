import { Icon } from "../ui/Icon.jsx";
import {
  money,
  markName,
  mediaSrc,
  packOf,
  groundOf,
  facesOf,
} from "../../services/catalog.js";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export default function ProductCard({ p, i }) {
  const { openQuick } = useShopUi();
  const faces = facesOf(p);
  const pack = packOf(p);
  const notes = p.notes ? p.notes.split(" · ") : [];

  return (
    <article
      className="item reveal"
      data-card={p.id}
      style={{ "--i": i % 2 }}
      aria-label={`${p.name}, ${p.kind}`}
    >
      <button
        className={`item__stage${p.photo ? " item__stage--photo" : ""}`}
        type="button"
        onClick={() => openQuick(p.id)}
        style={{ "--ground": groundOf(p) }}
        aria-label={`View ${p.name}, ${p.kind}`}
      >
        <span className={`item__name${p.name.length > 12 ? " item__name--long" : ""}`}>
          {p.name}
          <Icon name={markName(p)} />
        </span>
        <img {...mediaSrc(p)} />
        {pack && <img className="item__pack" src={pack} alt="" width="1600" height="2000" loading="lazy" />}
      </button>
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
        <p className="label item__type">{p.kind}</p>
      </div>
      <p className="item__mood">{p.mood}</p>
      {notes.length > 0 && (
        <div className="notes">
          <span>Tastes of</span>
          <ul>
            {notes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      )}
      <ul className="facts">
        {p.place && (
          <>
            <li><Icon name="origin" />{p.place}</li>
            <li><Icon name="altitude" />{p.alt}</li>
          </>
        )}
        <li><Icon name={p.line === "gifts" ? "gift" : "weight"} />{p.size}</li>
      </ul>
      <div className="item__buy">
        <span className="price">{money(p.price)}</span>
        <button className="btn" type="button" data-add={p.id}>Add to bag</button>
      </div>
    </article>
  );
}
