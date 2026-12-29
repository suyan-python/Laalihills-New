import { Link } from "react-router-dom";

import { Icon } from "../ui/Icon.jsx";
import CastStrip from "../shop/CastStrip.jsx";

export default function IndexSection() {
  return (
    <section
      id="named-for-you"
      className="cast2"
      aria-labelledby="cast-title"
    >
      <div className="wrap sec-head">
        <p className="label reveal">Named for you</p>
        <div>
          <h2 id="cast-title" className="display reveal">
            {"The Seven. "}
            <span className="keep">One of them is yours.</span>
          </h2>
          <p className="lead reveal">
            {"Each "}
            <span className="key key--coffee">
              <Icon name="coffee" />
              coffee
            </span>
            {" and "}
            <span className="key key--tea">
              <Icon name="tea" />
              tea
            </span>
            {
              " is named for one of them. Choose the one who reminds you of someone, or of yourself."
            }
          </p>
          <p className="cast2__way reveal">
            <Link to="/our-story#s-leaves">
              Follow them down the hills
              <svg aria-hidden="true" viewBox="0 0 8 14">
                <path d="M1 1l6 6-6 6"></path>
              </svg>
            </Link>
          </p>
        </div>
      </div>
      <div
        className="strip"
        id="strip"
        role="group"
        aria-label="The Seven"
      >
        <CastStrip />
      </div>
      <div className="scan reveal">
        <figure className="scan__pic par">
          <img
            src="/assets/img/scan_pack.webp?v=25"
            srcSet={
              "/assets/img/scan_pack_s.webp?v=25 1000w, /assets/img/scan_pack.webp?v=25 2000w"
            }
            sizes={
              "(max-width: 599px) 69vw, (max-width: 1023px) 21vw, 20vw"
            }
            alt={
              "A hand holds a phone in front of a pouch of Maruni coffee; the screen shows Maruni, the dancer the coffee is named for"
            }
            width="2000"
            height="1500"
            loading="lazy"
          />
        </figure>
        <div className="scan__words">
          <p className="label">
            <Icon name="scan" />
            On every pack
          </p>
          <h3>Scan the pack. Meet who it is named for.</h3>
          <p>
            {
              "The code opens their story, and the hill your cup came down from."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
