import { Icon } from "../ui/Icon.jsx";
import { cast, fullKind, light, standOf, money } from "../../services/catalog.js";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export default function CastStrip() {
  const { castId, showCast } = useShopUi();

  const pick = (id, e) => {
    showCast(id);
    const w = e.currentTarget.closest(".who");
    const y = e.currentTarget.getBoundingClientRect().top;
    if (w) {
      w.querySelector(".who__open")?.focus({ preventScroll: true });
      if (innerWidth < 1024) {
        scrollBy({ top: w.getBoundingClientRect().top - y, behavior: "instant" });
        w.scrollIntoView();
      }
    }
  };

  return (
    <>
      {cast.map((p) => {
        const on = castId === p.id;
        const stand = standOf(p);
        return (
          <article
            key={p.id}
            className={`who${on ? " is-on" : ""}`}
            id={`who-${p.id}`}
            style={{ "--ground": p.ground }}
            data-who={p.id}
          >
            <button
              className="who__tab"
              type="button"
              aria-expanded={on}
              aria-label={`${p.name}, ${fullKind(p)}`}
              onClick={(e) => pick(p.id, e)}
            >
              <Icon name={p.line === "beans" ? "coffee" : "tea"} />
              <span className="who__name">{p.name}</span>
              <img src={p.spot} alt="" width="320" height="320" loading="lazy" />
            </button>
            <div className="who__open" tabIndex={-1}>
              <span className={`who__stand fig--${p.id}`} style={{ "--ar": p.w / 1000 }}>
                <img
                  className="who__fig"
                  src={stand}
                  srcSet={`${light(stand)} ${Math.round(p.w * 0.9)}w, ${stand} ${Math.round(p.w * 1.8)}w`}
                  sizes={`(max-width: 1023px) calc(48vh * ${p.w / 1000}), calc(80vh * ${p.w / 1000})`}
                  alt={p.desc}
                  width={p.w}
                  height={p.id === "kala" ? 965 : 1050}
                  loading="lazy"
                />
              </span>
              <div className="who__info">
                <p className="label">
                  <Icon name={p.line === "beans" ? "coffee" : "tea"} />
                  {fullKind(p)}
                </p>
                <h3 className="display">{p.name}</h3>
                <p className="mood">{p.mood}</p>
                {p.notes && <p className="notes"><span>Tastes of</span>{` ${p.notes}`}</p>}
                <p className="lead">{p.story}</p>
                <ul className="facts">
                  <li><Icon name="origin" />{p.place}</li>
                  <li><Icon name="altitude" />{p.alt}</li>
                  <li><Icon name="weight" />{p.size}</li>
                </ul>
                <div className="buy">
                  <span className="price">{money(p.price)}</span>
                  <button className="btn" type="button" data-add={p.id}>Add to bag</button>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </>
  );
}
