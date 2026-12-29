import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import IconSprite from "../ui/IconSprite.jsx";
import Toast from "../ui/Toast.jsx";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import BagDrawer from "../home/BagDrawer.jsx";
import useSiteChrome from "../../hooks/useSiteChrome.js";
import useReveal from "../../hooks/useReveal.js";
import usePayResult from "../../hooks/usePayResult.js";
import { useShopUi } from "../../context/ShopUiContext.jsx";

let previousPathname = null;

export default function AppLayout({ home, page, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBag, showCast } = useShopUi();
  const location = useLocation();
  const lastPath = useRef(previousPathname);

  useSiteChrome({ menuOpen, setMenuOpen, pathname: location.pathname });
  useReveal([location.pathname]);
  usePayResult();

  // Layout effects run before the browser paints the new route, so a new page is
  // already at its top (or its hash target) on the first frame.
  useLayoutEffect(() => {
    document.body.id = "top";
    setMenuOpen(false);
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location.pathname, location.hash, location.key]);

  // A link from another page can open the bag (/#bag) or one of the seven (/#who-kala).
  // Landing from another page jumps straight to the section; the same page glides there.
  useLayoutEffect(() => {
    if (!home || !location.hash) return;
    const target = location.hash.slice(1);
    const smooth = lastPath.current === location.pathname;
    if (location.hash === "#bag") {
      openBag();
      return;
    }
    const el = document.getElementById(target);
    if (!el) return;
    if (target.startsWith("who-")) showCast(target.slice(4));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: smooth && !reduce ? "smooth" : "instant" });
  }, [home, location.pathname, location.hash, location.key, openBag, showCast]);

  useEffect(() => {
    lastPath.current = location.pathname;
    previousPathname = location.pathname;
  }, [location.pathname]);

  return (
    <>
      <IconSprite />
      <Header home={home} page={page} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      {children}
      <Footer home={home} page={page} />
      <BagDrawer />
      <Toast />
      <a className="totop" href="#top" aria-label="Back to the top">
        <svg aria-hidden="true" viewBox="0 0 20 20">
          <path
            d="M10 16V4M5 9l5-5 5 5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </a>
    </>
  );
}
