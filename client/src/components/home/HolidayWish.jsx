import { Icon } from "../ui/Icon.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export default function HolidayWish({ onDismiss }) {
  const { openQuick, wishHidden, wishGoing } = useShopUi();
  return (
    <aside
      className={`wish${wishGoing ? " is-going" : ""}`}
      id="wish"
      aria-labelledby="wish-title"
      hidden={wishHidden}
    >
      <div className="wish__pic">
        <img
          src="/assets/img/tubeset_s.webp?v=22"
          alt="A hand lifts one glass tube from a red box of seven"
          width="1000"
          height="667"
        />
      </div>
      <div className="wish__words">
        <p className="label">
          <Icon name="gift" />
          For the holidays
        </p>
        <h2 id="wish-title">Seven days, seven small glass tubes.</h2>
        <p>
          Three coffees and four teas in one red box. Open one a day, or all of them together.
        </p>
        <div className="wish__do">
          <button className="btn" type="button" onClick={() => { onDismiss(); openQuick("tasting-set"); }}>
            See the set
          </button>
          <button className="link" type="button" onClick={() => onDismiss("later")}>
            Walk the hills first
          </button>
        </div>
      </div>
      <button
        className="x"
        type="button"
        onClick={() => onDismiss("never")}
        aria-label="Close, and do not show this again"
      >
        <Icon name="close" />
      </button>
    </aside>
  );
}
