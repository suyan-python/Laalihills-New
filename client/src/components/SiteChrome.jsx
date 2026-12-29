import { Link } from "react-router-dom";

export function IconSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
      <symbol id="lh-coffee" viewBox="0 0 48 48">
        <ellipse
          cx="16.2"
          cy="24"
          rx="9.4"
          ry="15.6"
          transform="rotate(-32 16.2 24)"
        ></ellipse>
        <path d="M24,18.7A9.4 15.6 32 1 1 24,37.5"></path>
        <path
          transform="rotate(-32 16.2 24)"
          d="M16.2 8.4c7.5 9.4 -7.5 21.8 0 31.2"
        ></path>
        <path
          transform="rotate(32 31.8 24)"
          d="M31.8 8.4c-7.5 9.4 7.5 21.8 0 31.2"
        ></path>
      </symbol>
      <symbol id="lh-tea" viewBox="0 0 48 48">
        <path d="M24 35C12 36 5.5 27 5.5 13c11.5 0 18.5 9 18.5 22z"></path>
        <path
          transform="matrix(-1 0 0 1 48 0)"
          d="M24 35C12 36 5.5 27 5.5 13c11.5 0 18.5 9 18.5 22z"
        ></path>
        <path
          d={
            "M18.7 17.5C18.5 12 20.5 8 24 4.5c3.5 3.5 5.5 7.5 5.3 13M24 35c0 3.5-.6 6-2.5 8.5M12.5 20.5l5.5 7M35.5 20.5l-5.5 7"
          }
        ></path>
      </symbol>
      <symbol id="lh-altitude" viewBox="0 -2 48 48">
        <path d="M5 38l13-20 7 10 5-7 13 17z"></path>
        <path d="M38 20V6M34 10l4-4 4 4"></path>
      </symbol>
      <symbol id="lh-origin" viewBox="0 1.5 48 48">
        <path d="M24 42s-12-12-12-21a12 12 0 0124 0c0 9-12 21-12 21z"></path>
        <circle cx="24" cy="21" r="4"></circle>
      </symbol>
      <symbol id="lh-roast" viewBox="0 2 48 48">
        <path
          d={
            "M24 42c-8 0-12-6-12-12 0-8 8-10 8-20 6 4 8 8 7 13 3-1 4-4 4-6 4 4 5 8 5 13 0 6-4 12-12 12z"
          }
        ></path>
      </symbol>
      <symbol id="lh-weight" viewBox="0 0 48 48">
        <path d="M10 40h28l-4-22H14z"></path>
        <circle cx="24" cy="12" r="4"></circle>
        <path d="M19 30h10"></path>
      </symbol>
      <symbol id="lh-gift" viewBox="0 1 48 48">
        <path d="M6 21.5h36v7H6zM9.5 28.5h29v15h-29zM24 21.5v22"></path>
        <g transform="translate(24 21.5)">
          <path
            transform="rotate(-42)"
            d={
              "M0 0C-3.5 -5.4 -7 -8.3 -7 -12.2C-7 -16.3 -2.1 -17.6 0 -11.5C2.1 -17.6 7 -16.3 7 -12.2C7 -8.3 3.5 -5.4 0 0z"
            }
          ></path>
          <path
            transform="rotate(42)"
            d={
              "M0 0C-3.5 -5.4 -7 -8.3 -7 -12.2C-7 -16.3 -2.1 -17.6 0 -11.5C2.1 -17.6 7 -16.3 7 -12.2C7 -8.3 3.5 -5.4 0 0z"
            }
          ></path>
        </g>
      </symbol>
      <symbol id="lh-delivery" viewBox="0 1 48 48">
        <path d="M6 16l18-9 18 9v18l-18 9-18-9z"></path>
        <path d="M6 16l18 9 18-9M24 25v18"></path>
      </symbol>
      <symbol id="lh-scan" viewBox="0 0 48 48">
        <path d="M8 16V8h8M32 8h8v8M40 32v8h-8M16 40H8v-8"></path>
        <path d="M16 24h16"></path>
      </symbol>
      <symbol id="lh-the-cast" viewBox="0 1.5 48 48">
        <circle cx="24" cy="16" r="7"></circle>
        <path d="M10 42c0-8 6-14 14-14s14 6 14 14"></path>
      </symbol>
      <symbol id="lh-bag" viewBox="0 0 20 20">
        <path d="M3.5 6.5h13l-1 11h-11zM7 6.5V5a3 3 0 0 1 6 0v1.5"></path>
      </symbol>
      <symbol id="lh-close" viewBox="0 0 20 20">
        <path d="M4 4l12 12M16 4L4 16"></path>
      </symbol>
    </svg>
  );
}

export function HomeHeader() {
  return (
    <>
      <header className="nav" data-open="false">
        <button
          className="nav__menu"
          type="button"
          aria-expanded="false"
          aria-controls="nav-links"
          aria-label="Open menu"
        >
          <svg
            width="22"
            height="14"
            viewBox="0 0 22 14"
            aria-hidden="true"
          >
            <path
              d="M1 1h20M1 7h20M1 13h12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            ></path>
          </svg>
        </button>
        <a
          className="nav__brand"
          href="#top"
          aria-label="Laali Hills, home"
        >
          <img
            src="/assets/logo/name_words.svg"
            alt=""
            width="982"
            height="128"
          />
        </a>
        <nav id="nav-links" className="nav__links" aria-label="Main">
          <ul className="nav__l">
            <li>
              <a href="#coffee">Coffee</a>
            </li>
            <li>
              <a href="#tea">Tea</a>
            </li>
            <li>
              <a href="#gifts">Gifts</a>
            </li>
            <li>
              <a href="#corporate">Corporate</a>
            </li>
          </ul>
          <ul className="nav__r">
            <li>
              <Link to="/our-story">Our story</Link>
            </li>
            <li>
              <Link to="/help">Contact</Link>
            </li>
          </ul>
        </nav>
        <button
          className="nav__bag"
          type="button"
          data-bag-open=""
          aria-label="Bag, 0 items"
        >
          <svg aria-hidden="true">
            <use href="#lh-bag"></use>
          </svg>
          <span className="nav__bag-txt">Bag</span>
          <span className="bag-count">0</span>
        </button>
      </header>
      <nav className="tabbar" aria-label="Shop">
        <a href="#coffee">
          <svg aria-hidden="true">
            <use href="#lh-coffee"></use>
          </svg>
          Coffee
        </a>
        <a href="#tea">
          <svg aria-hidden="true">
            <use href="#lh-tea"></use>
          </svg>
          Tea
        </a>
        <a href="#gifts">
          <svg aria-hidden="true">
            <use href="#lh-gift"></use>
          </svg>
          Gifts
        </a>
        <button type="button" data-bag-open="">
          <svg aria-hidden="true">
            <use href="#lh-bag"></use>
          </svg>
          Bag
          <span className="bag-count">0</span>
        </button>
      </nav>
    </>
  );
}

export function InfoHeader({ page }) {
  return (
    <>
      <header className="nav" data-open="false">
        <button
          className="nav__menu"
          type="button"
          aria-expanded="false"
          aria-controls="nav-links"
          aria-label="Open menu"
        >
          <svg
            width="22"
            height="14"
            viewBox="0 0 22 14"
            aria-hidden="true"
          >
            <path
              d="M1 1h20M1 7h20M1 13h12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            ></path>
          </svg>
        </button>
        <Link
          className="nav__brand"
          to="/"
          aria-label="Laali Hills, home"
        >
          <img
            src="/assets/logo/name_words.svg"
            alt=""
            width="982"
            height="128"
          />
        </Link>
        <nav id="nav-links" className="nav__links" aria-label="Main">
          <ul className="nav__l">
            <li>
              <Link to="/#coffee">Coffee</Link>
            </li>
            <li>
              <Link to="/#tea">Tea</Link>
            </li>
            <li>
              <Link to="/#gifts">Gifts</Link>
            </li>
            <li>
              <Link to="/#corporate">Corporate</Link>
            </li>
          </ul>
          <ul className="nav__r">
            <li>
              <Link
                to="/our-story"
                className={page === "story" ? "is-here" : undefined}
                aria-current={page === "story" ? "page" : undefined}
              >
                Our story
              </Link>
            </li>
            <li>
              <Link
                to="/help"
                className={page === "help" ? "is-here" : undefined}
                aria-current={page === "help" ? "page" : undefined}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <Link
          className="nav__bag"
          to="/#bag"
          aria-label="Your bag"
        >
          <svg aria-hidden="true">
            <use href="#lh-bag"></use>
          </svg>
          <span className="nav__bag-txt">Bag</span>
          <span className="bag-count">0</span>
        </Link>
      </header>
      <nav className="tabbar" aria-label="Shop">
        <Link to="/#coffee">
          <svg aria-hidden="true">
            <use href="#lh-coffee"></use>
          </svg>
          Coffee
        </Link>
        <Link to="/#tea">
          <svg aria-hidden="true">
            <use href="#lh-tea"></use>
          </svg>
          Tea
        </Link>
        <Link to="/#gifts">
          <svg aria-hidden="true">
            <use href="#lh-gift"></use>
          </svg>
          Gifts
        </Link>
        <Link to="/#bag">
          <svg aria-hidden="true">
            <use href="#lh-bag"></use>
          </svg>
          Bag
          <span className="bag-count">0</span>
        </Link>
      </nav>
    </>
  );
}

export function HomeFooter() {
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
                    data-bag-open=""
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

export function InfoFooter({ page }) {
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
