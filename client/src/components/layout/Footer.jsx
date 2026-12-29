import { Link } from "react-router-dom";
import { Icon } from "../ui/Icon.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export function HomeFooter() {
  const { openBag } = useShopUi();
  return (
<footer className="foot">
    <div className="foot__ridge">
      <div className="foot__scene">
        <img
          className="foot__dusk"
          src="/assets/img/hills_dusk.webp?v=4"
          srcSet={
            "/assets/img/hills_dusk_s.webp?v=4 1000w, /assets/img/hills_dusk.webp?v=4 2160w"
          }
          sizes="100vw"
          alt="The same hills at dusk, the snow gone rose"
          width="2160"
          height="1340"
          loading="lazy"
        />
        <i
          className="glow"
          style={{ "--x": "28.2", "--y": "52.8", "--w": "3.6" }}
        ></i>
        <i
          className="glow glow--fire"
          style={{ "--x": "53.0", "--y": "91.9", "--w": "19" }}
        ></i>
        <ul className="foot__cast" aria-label="The seven">
          <li
            className="fig--vaidya"
            style={{ "--x": "3.2", "--y": "55.9", "--w": "8.23" }}
          >
            <a
              href="#who-vaidya"
              data-cast="vaidya"
              aria-label="Meet Vaidya"
            >
              <img
                src="/assets/cast/dusk_vaidya.webp?v=5"
                alt=""
                width="280"
                height="504"
                loading="lazy"
              />
            </a>
          </li>
          <li
            className="fig--maruni"
            style={{ "--x": "14.84", "--y": "61.2", "--w": "15.22" }}
          >
            <a
              href="#who-maruni"
              data-cast="maruni"
              aria-label="Meet Maruni"
            >
              <img
                src="/assets/cast/dusk_maruni.webp?v=5"
                alt=""
                width="392"
                height="504"
                loading="lazy"
              />
            </a>
          </li>
          <li
            className="fig--ani"
            style={{ "--x": "33.47", "--y": "75.6", "--w": "8.89" }}
          >
            <a href="#who-ani" data-cast="ani" aria-label="Meet Ani">
              <img
                src="/assets/cast/dusk_ani.webp?v=5"
                alt=""
                width="404"
                height="504"
                loading="lazy"
              />
            </a>
          </li>
          <li
            className="fig--jhakri"
            style={{ "--x": "45.77", "--y": "63.1", "--w": "9.03" }}
          >
            <a
              href="#who-jhakri"
              data-cast="jhakri"
              aria-label="Meet Jhakri"
            >
              <img
                src="/assets/cast/dusk_jhakri.webp?v=5"
                alt=""
                width="228"
                height="504"
                loading="lazy"
              />
            </a>
          </li>
          <li
            className="fig--muuiya"
            style={{ "--x": "58.21", "--y": "66.9", "--w": "9.08" }}
          >
            <a
              href="#who-muuiya"
              data-cast="muuiya"
              aria-label="Meet Muuiya"
            >
              <img
                src="/assets/cast/dusk_muuiya.webp?v=5"
                alt=""
                width="296"
                height="504"
                loading="lazy"
              />
            </a>
          </li>
          <li
            className="fig--kala"
            style={{ "--x": "70.7", "--y": "75.9", "--w": "11.9" }}
          >
            <a href="#who-kala" data-cast="kala" aria-label="Meet Kala">
              <img
                src="/assets/cast/dusk_kala.webp?v=5"
                alt=""
                width="510"
                height="463"
                loading="lazy"
              />
            </a>
          </li>
          <li
            className="fig--raani"
            style={{ "--x": "91.01", "--y": "64.5", "--w": "5.88" }}
          >
            <a
              href="#who-raani"
              data-cast="raani"
              aria-label="Meet Raani"
            >
              <img
                src="/assets/cast/dusk_raani.webp?v=5"
                alt=""
                width="178"
                height="504"
                loading="lazy"
              />
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div className="foot__land band band--green">
      <div className="wrap">
        <div className="foot__nav">
          <nav aria-label="Shop">
            <p className="label">Shop</p>
            <ul>
              <li>
                <a href="#coffee">Coffee</a>
              </li>
              <li>
                <a href="#tea">Tea</a>
              </li>
              <li>
                <a href="#gifts">Gift sets</a>
              </li>
              <li>
                <a href="#corporate">Corporate gifts</a>
              </li>
            </ul>
          </nav>
          <nav aria-label="The hills">
            <p className="label">The hills</p>
            <ul>
              <li>
                <Link to="/our-story">Our story</Link>
              </li>
              <li>
                <a href="#named-for-you">Named for you</a>
              </li>
              <li>
                <button
                  className="foot__bag"
                  type="button"
                  onClick={() => openBag()}
                >
                  Your bag
                </button>
              </li>
            </ul>
          </nav>
          <nav aria-label="Help">
            <p className="label">Help</p>
            <ul>
              <li>
                <Link to="/help">Help and contact</Link>
              </li>
              <li>
                <Link to="/shipping">Shipping</Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label">Find us</p>
            <address>
              Kathmandu, Nepal
              <br />
              <a href="mailto:hello@laalihills.com">
                hello@laalihills.com
              </a>
            </address>
            <ul className="foot__social" aria-label="Follow Laali Hills">
              <li>
                <a
                  href="https://www.instagram.com/"
                  aria-label="Instagram"
                  rel="noopener"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <rect
                      x="3.5"
                      y="3.5"
                      width="17"
                      height="17"
                      rx="4.5"
                    ></rect>
                    <circle cx="12" cy="12" r="4"></circle>
                    <circle cx="17.2" cy="6.8" r=".5"></circle>
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/"
                  aria-label="Facebook"
                  rel="noopener"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path
                      d={
                        "M14 21v-8h3l.5-3.5H14V7.4c0-1 .5-1.7 1.9-1.7h1.7V3.2c-.4-.1-1.4-.2-2.5-.2C12.6 3 11 4.5 11 7.1v2.4H8V13h3v8"
                      }
                    ></path>
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/"
                  aria-label="TikTok"
                  rel="noopener"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M14 3v12.2a3.3 3.3 0 1 1-3.3-3.3"></path>
                    <path d="M14 3c.3 2.6 2 4.4 4.6 4.7"></path>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://x.com/" aria-label="X" rel="noopener">
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M4.5 4l15 16M19.5 4l-15 16"></path>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="foot__close band band--ink">
      <div className="wrap foot__sign rise">
        <img
          src="/assets/logo/lockup_tagline_red.svg"
          alt="Laali Hills. Best brews from the higher belts."
          width="910"
          height="199"
          loading="lazy"
        />
      </div>
      <div className="wrap foot__base">
        <p>© 2027 Laali Hills</p>
        <a className="foot__up" href="#top">
          Back to the hills
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path
              d="M10 16V4M5 9l5-5 5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </a>
      </div>
    </div>
  </footer>
  );
}

function InfoFooter({ page }) {
  const { openBag } = useShopUi();
  return (
<footer className="foot foot--slim">
    <div className="foot__lining" aria-hidden="true"></div>
    <div className="foot__ridge">
      <p className="foot__bye reveal">
        Come back whenever. The hills will be here.
      </p>
      <div className="foot__scene">
        <img
          className="foot__dusk"
          src="/assets/img/hills_dusk.webp?v=4"
          srcSet={
            "/assets/img/hills_dusk_s.webp?v=4 1000w, /assets/img/hills_dusk.webp?v=4 2160w"
          }
          sizes="100vw"
          alt="The same hills at dusk, the snow gone rose"
          width="2160"
          height="1340"
          loading="lazy"
        />
        <i
          className="glow"
          style={{ "--x": "28.2", "--y": "52.8", "--w": "3.6" }}
        ></i>
        <i
          className="glow glow--fire"
          style={{ "--x": "53.0", "--y": "91.9", "--w": "19" }}
        ></i>
        <ul className="foot__cast" aria-label="The seven">
          <li
            className="fig--vaidya"
            style={{ "--x": "3.2", "--y": "55.9", "--w": "8.23" }}
          >
            <Link to="/#who-vaidya" aria-label="Meet Vaidya">
              <img
                src="/assets/cast/dusk_vaidya.webp?v=5"
                alt=""
                width="280"
                height="504"
                loading="lazy"
              />
            </Link>
          </li>
          <li
            className="fig--maruni"
            style={{ "--x": "14.84", "--y": "61.2", "--w": "15.22" }}
          >
            <Link to="/#who-maruni" aria-label="Meet Maruni">
              <img
                src="/assets/cast/dusk_maruni.webp?v=5"
                alt=""
                width="392"
                height="504"
                loading="lazy"
              />
            </Link>
          </li>
          <li
            className="fig--ani"
            style={{ "--x": "33.47", "--y": "75.6", "--w": "8.89" }}
          >
            <Link to="/#who-ani" aria-label="Meet Ani">
              <img
                src="/assets/cast/dusk_ani.webp?v=5"
                alt=""
                width="404"
                height="504"
                loading="lazy"
              />
            </Link>
          </li>
          <li
            className="fig--jhakri"
            style={{ "--x": "45.77", "--y": "63.1", "--w": "9.03" }}
          >
            <Link to="/#who-jhakri" aria-label="Meet Jhakri">
              <img
                src="/assets/cast/dusk_jhakri.webp?v=5"
                alt=""
                width="228"
                height="504"
                loading="lazy"
              />
            </Link>
          </li>
          <li
            className="fig--muuiya"
            style={{ "--x": "58.21", "--y": "66.9", "--w": "9.08" }}
          >
            <Link to="/#who-muuiya" aria-label="Meet Muuiya">
              <img
                src="/assets/cast/dusk_muuiya.webp?v=5"
                alt=""
                width="296"
                height="504"
                loading="lazy"
              />
            </Link>
          </li>
          <li
            className="fig--kala"
            style={{ "--x": "70.7", "--y": "75.9", "--w": "11.9" }}
          >
            <Link to="/#who-kala" aria-label="Meet Kala">
              <img
                src="/assets/cast/dusk_kala.webp?v=5"
                alt=""
                width="510"
                height="463"
                loading="lazy"
              />
            </Link>
          </li>
          <li
            className="fig--raani"
            style={{ "--x": "91.01", "--y": "64.5", "--w": "5.88" }}
          >
            <Link to="/#who-raani" aria-label="Meet Raani">
              <img
                src="/assets/cast/dusk_raani.webp?v=5"
                alt=""
                width="178"
                height="504"
                loading="lazy"
              />
            </Link>
          </li>
        </ul>
      </div>
    </div>
    <div className="foot__land band band--green">
      <div className="wrap">
        <div className="foot__nav">
          <nav aria-label="Shop">
            <p className="label">Shop</p>
            <ul>
              <li>
                <Link to="/#coffee">Coffee</Link>
              </li>
              <li>
                <Link to="/#tea">Tea</Link>
              </li>
              <li>
                <Link to="/#gifts">Gift sets</Link>
              </li>
              <li>
                <Link to="/#corporate">Corporate gifts</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="The hills">
            <p className="label">The hills</p>
            <ul>
              <li>
                <Link to="/our-story">Our story</Link>
              </li>
              <li>
                <Link to="/#named-for-you">Named for you</Link>
              </li>
              <li>
                <Link to="/#bag">Your bag</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Help">
            <p className="label">Help</p>
            <ul>
              <li>
                <Link
                  to="/help"
                  aria-current={page === "help" ? "page" : undefined}
                >
                  Help and contact
                </Link>
              </li>
              <li>
                <Link to="/shipping">Shipping</Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label">Find us</p>
            <address>
              Kathmandu, Nepal
              <br />
              <a href="mailto:hello@laalihills.com">
                hello@laalihills.com
              </a>
            </address>
            <ul className="foot__social" aria-label="Follow Laali Hills">
              <li>
                <a
                  href="https://www.instagram.com/"
                  aria-label="Instagram"
                  rel="noopener"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <rect
                      x="3.5"
                      y="3.5"
                      width="17"
                      height="17"
                      rx="4.5"
                    ></rect>
                    <circle cx="12" cy="12" r="4"></circle>
                    <circle cx="17.2" cy="6.8" r=".5"></circle>
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/"
                  aria-label="Facebook"
                  rel="noopener"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path
                      d={
                        "M14 21v-8h3l.5-3.5H14V7.4c0-1 .5-1.7 1.9-1.7h1.7V3.2c-.4-.1-1.4-.2-2.5-.2C12.6 3 11 4.5 11 7.1v2.4H8V13h3v8"
                      }
                    ></path>
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/"
                  aria-label="TikTok"
                  rel="noopener"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M14 3v12.2a3.3 3.3 0 1 1-3.3-3.3"></path>
                    <path d="M14 3c.3 2.6 2 4.4 4.6 4.7"></path>
                  </svg>
                </a>
              </li>
              <li>
                <a href="https://x.com/" aria-label="X" rel="noopener">
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M4.5 4l15 16M19.5 4l-15 16"></path>
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="foot__close band band--ink">
      <div className="wrap foot__sign rise">
        <img
          src="/assets/logo/lockup_tagline_red.svg"
          alt="Laali Hills. Best brews from the higher belts."
          width="910"
          height="199"
          loading="lazy"
        />
      </div>
      <div className="wrap foot__base">
        <p>© 2027 Laali Hills</p>
        <a className="foot__up" href="#top">
          Back to the top
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path
              d="M10 16V4M5 9l5-5 5 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </a>
      </div>
    </div>
  </footer>
  );
}

export default function Footer({ home, page }) {
  return home ? <HomeFooter /> : <InfoFooter page={page} />;
}
