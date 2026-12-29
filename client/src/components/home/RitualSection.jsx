import { Icon } from "../ui/Icon.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";
import FinderResult from "../shop/FinderResult.jsx";
import GiftGrid from "../shop/GiftGrid.jsx";

const CHOICES = [
  ["family", "Family"],
  ["friend", "A friend"],
  ["far", "Someone far from home"],
  ["me", "Myself"],
];

export default function RitualSection() {
  const { finder, showFor } = useShopUi();
  return (
    <section
      id="gifts"
      className="gifts"
      aria-labelledby="gifts-title"
    >
      <div className="gifts__wrap" aria-hidden="true"></div>
      <div className="wrap">
        <div className="gifts__in">
          <div className="gifts__words">
            <p className="label reveal">
              <Icon name="gift" />
              Gifts
            </p>
            <h2 id="gifts-title" className="display reveal">
              A gift that carries its hill.
            </h2>
            <p className="lead reveal">
              {
                "A hand-picked lot from the hills, boxed, sealed and ready to give. For a host, a friend, a client, or the one who is far from home."
              }
            </p>
          </div>
          <figure className="gifts__pic par">
            <img
              src="/assets/img/gift_delight.webp?v=22"
              srcSet={
                "/assets/img/gift_delight_s.webp?v=22 1000w, /assets/img/gift_delight.webp?v=22 1600w"
              }
              sizes={
                "(max-width: 599px) 80vw, (max-width: 1023px) 101vw, 48vw"
              }
              alt={
                "Two sisters on a sofa: one has just lifted the illustrated red lid off a Laali Hills gift box and laughs, the other watches her face"
              }
              width="1600"
              height="2000"
              loading="lazy"
            />
          </figure>
          <div className="finder reveal">
            <p className="finder__ask" id="finder-ask">
              Who is it for?
            </p>
            <div
              className="finder__who"
              id="finder-who"
              role="group"
              aria-labelledby="finder-ask"
            >
              {CHOICES.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  data-for={key}
                  aria-pressed={finder === key}
                  onClick={() => showFor(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <FinderResult />
          </div>
        </div>
        <p className="label gifts__sub reveal">Gift sets</p>
        <div className="gifts__grid" id="gift-grid"><GiftGrid /></div>
      </div>
    </section>
  );
}
