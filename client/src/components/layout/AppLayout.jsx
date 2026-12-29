import { useEffect, useState } from "react";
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

export default function AppLayout({ home, page, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBag, showCast } = useShopUi();
  const location = useLocation();

  useSiteChrome({ menuOpen, setMenuOpen });
  useReveal([location.pathname]);
  usePayResult();

  useEffect(() => {
    document.body.id = "top";
    setMenuOpen(false);
  }, [location.pathname]);

  // A link from another page can open the bag (/#bag) or one of the seven (/#who-kala).
  useEffect(() => {
    if (!home || !location.hash) return;
    const target = location.hash.slice(1);
    if (location.hash === "#bag") {
      openBag();
      return;
    }
    const timer = setTimeout(() => {
      const el = document.getElementById(target);
      if (!el) return;
      if (target.startsWith("who-")) showCast(target.slice(4));
      el.scrollIntoView();
    }, 60);
    return () => clearTimeout(timer);
  }, [home, location.pathname, location.hash, openBag, showCast]);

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
