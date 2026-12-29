import { Link } from "react-router-dom";
import { Icon } from "../ui/Icon.jsx";
import { useBag } from "../../context/BagContext.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";

const MenuIcon = () => (
  <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true">
    <path
      d="M1 1h20M1 7h20M1 13h12"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export default function Header({ home, page, menuOpen, setMenuOpen }) {
  const { count, bump } = useBag();
  const { openBag } = useShopUi();
  const prefix = home ? "" : "/";
  const to = (id) => `${prefix}#${id}`;
  const state = (key) => (page === key ? { className: "is-here", "aria-current": "page" } : {});

  return (
    <>
      <header className="nav" data-menu={menuOpen ? "true" : "false"}>
        <button
          className="nav__menu"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <MenuIcon />
        </button>
        <Link className="nav__brand" to="/" aria-label="Laali Hills, home">
          <img src="/assets/logo/name_words.svg" alt="" width="982" height="128" />
        </Link>
        <nav id="nav-links" className="nav__links" aria-label="Main">
          <ul className="nav__l">
            <li><Link to={to("coffee")} onClick={() => setMenuOpen(false)}>Coffee</Link></li>
            <li><Link to={to("tea")} onClick={() => setMenuOpen(false)}>Tea</Link></li>
            <li><Link to={to("gifts")} onClick={() => setMenuOpen(false)}>Gifts</Link></li>
            <li><Link to={to("corporate")} onClick={() => setMenuOpen(false)}>Corporate</Link></li>
          </ul>
          <ul className="nav__r">
            <li>
              <Link to="/our-story" onClick={() => setMenuOpen(false)} {...state("story")}>
                Our story
              </Link>
            </li>
            <li>
              <Link to="/help" onClick={() => setMenuOpen(false)} {...state("help")}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        {home ? (
          <button
            key={bump}
            className={`nav__bag${bump ? " bump" : ""}`}
            type="button"
            onClick={() => openBag()}
            aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`}
          >
            <Icon name="bag" />
            <span className="nav__bag-txt">Bag</span>
            <span className="bag-count">{count}</span>
          </button>
        ) : (
          <Link className="nav__bag" to="/#bag" aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`}>
            <Icon name="bag" />
            <span className="nav__bag-txt">Bag</span>
            <span className="bag-count">{count}</span>
          </Link>
        )}
      </header>
      <nav className="tabbar" aria-label="Shop">
        <Link to={to("coffee")}>
          <Icon name="coffee" />
          Coffee
        </Link>
        <Link to={to("tea")}>
          <Icon name="tea" />
          Tea
        </Link>
        <Link to={to("gifts")}>
          <Icon name="gift" />
          Gifts
        </Link>
        {home ? (
          <button type="button" data-bag-open="" onClick={() => openBag()}>
            <Icon name="bag" />
            Bag
            <span className="bag-count">{count}</span>
          </button>
        ) : (
          <Link to="/#bag">
            <Icon name="bag" />
            Bag
            <span className="bag-count">{count}</span>
          </Link>
        )}
      </nav>
    </>
  );
}
