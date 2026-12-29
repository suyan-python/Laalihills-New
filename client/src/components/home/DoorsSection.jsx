import { Icon } from "../ui/Icon.jsx";

export default function DoorsSection() {
  return (
    <div className="say2 say2--doors">
      <nav className="wrap doors reveal" aria-label="Ways in">
        <a
          className="doorway"
          href="#coffee"
          style={{ "--tint": "#DEC3AE", "--deep": "#5C3B2B" }}
        >
          <span className="doorway__pic">
            <img
              src="/assets/img/door_coffee.webp?v=36"
              srcSet={
                "/assets/img/door_coffee_s.webp?v=36 700w, /assets/img/door_coffee.webp?v=36 1200w"
              }
              sizes={
                "(max-width: 599px) 33vw, (max-width: 1023px) 44vw, 20vw"
              }
              alt=""
              width="1200"
              height="1200"
              loading="lazy"
            />
          </span>
          <span className="doorway__body">
            <span className="doorway__chip">
              <Icon name="coffee" />
            </span>
            <span className="doorway__word">Coffee</span>
            <span className="doorway__line">
              Dark, medium and light, from Gulmi and Syangja.
            </span>
            <span className="doorway__cta">Shop coffee</span>
          </span>
        </a>
        <a
          className="doorway"
          href="#tea"
          style={{ "--tint": "#D3D6C4", "--deep": "#34503F" }}
        >
          <span className="doorway__pic">
            <img
              src="/assets/img/door_tea.webp?v=37"
              srcSet={
                "/assets/img/door_tea_s.webp?v=37 700w, /assets/img/door_tea.webp?v=37 1200w"
              }
              sizes={
                "(max-width: 599px) 33vw, (max-width: 1023px) 44vw, 20vw"
              }
              alt=""
              width="1200"
              height="1200"
              loading="lazy"
            />
          </span>
          <span className="doorway__body">
            <span className="doorway__chip">
              <Icon name="tea" />
            </span>
            <span className="doorway__word">Tea</span>
            <span className="doorway__line">
              Black, white, oolong and herbal, from the eastern hills.
            </span>
            <span className="doorway__cta">Shop tea</span>
          </span>
        </a>
        <a
          className="doorway"
          href="#gifts"
          style={{ "--tint": "#EFDBD3", "--deep": "#A62A34" }}
        >
          <span className="doorway__pic">
            <img
              src="/assets/img/door_gifts.webp?v=25"
              srcSet={
                "/assets/img/door_gifts_s.webp?v=25 700w, /assets/img/door_gifts.webp?v=25 1200w"
              }
              sizes={
                "(max-width: 599px) 33vw, (max-width: 1023px) 44vw, 20vw"
              }
              alt=""
              width="1200"
              height="1200"
              loading="lazy"
            />
          </span>
          <span className="doorway__body">
            <span className="doorway__chip">
              <Icon name="gift" />
            </span>
            <span className="doorway__word">Gifts</span>
            <span className="doorway__line">
              Give a piece of the hills.
            </span>
            <span className="doorway__cta">Shop gifts</span>
          </span>
        </a>
        <a
          className="doorway"
          href="#makers"
          style={{ "--tint": "#E7E0EF", "--deep": "#5F4F80" }}
        >
          <span className="doorway__pic">
            <img
              src="/assets/img/door_makers.webp?v=38"
              srcSet={
                "/assets/img/door_makers_s.webp?v=38 700w, /assets/img/door_makers.webp?v=38 1200w"
              }
              sizes={
                "(max-width: 599px) 33vw, (max-width: 1023px) 44vw, 20vw"
              }
              alt=""
              width="1200"
              height="1200"
              loading="lazy"
            />
          </span>
          <span className="doorway__body">
            <span className="doorway__chip">
              <img
                src="/assets/logo/bloom_small_plum.png"
                alt=""
                width="26"
                height="26"
              />
            </span>
            <span className="doorway__word">The makers</span>
            <span className="doorway__line">
              The hands it came through.
            </span>
            <span className="doorway__cta">Meet them</span>
          </span>
        </a>
      </nav>
    </div>
  );
}
