import { useEffect, useLayoutEffect } from "react";
import { readFlag, setFlag } from "../services/storage.js";
import { PRERENDER } from "../services/prerender.js";

const LAST_DAY = new Date(2027, 0, 15, 23, 59).getTime();
const BAR_KEY = "lh-bar-2026";
const WISH_KEY = "lh-wish-2026";

// The holiday bar and wish note: once a season, dismissed for the visit or the season.
export default function useHolidayWish({
  setBarHidden,
  setWishHidden,
  setWishGoing,
  dialogOpen,
}) {
  // Layout effect: decide before the first paint so the bar never jumps in after hydration.
  useLayoutEffect(() => {
    if (PRERENDER) return;
    setBarHidden(Date.now() > LAST_DAY || readFlag(BAR_KEY));
  }, [setBarHidden]);

  useEffect(() => {
    if (PRERENDER || Date.now() > LAST_DAY || readFlag(WISH_KEY)) return;
    const hero = document.querySelector(".hero");
    if (!hero) return;
    let onHero = false;
    let timer;
    const io = new IntersectionObserver(
      ([en], o) => {
        onHero = en.isIntersecting;
        if (!onHero) {
          setWishGoing(true);
          setTimeout(() => {
            setWishHidden(true);
            setWishGoing(false);
          }, 400);
          o.disconnect();
          return;
        }
        timer = setTimeout(() => {
          if (onHero && !dialogOpen) setWishHidden(false);
        }, 300);
      },
      { rootMargin: "-45% 0px 0px" },
    );
    io.observe(hero);
    const onKey = (e) => {
      if (e.key === "Escape" && !dialogOpen) {
        setFlag(WISH_KEY, "later");
        setWishHidden(true);
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      io.disconnect();
      removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setWishHidden]);

  const dismissWish = (how = "later") => {
    if (how) setFlag(WISH_KEY, how);
    setWishGoing(true);
    setTimeout(() => {
      setWishHidden(true);
      setWishGoing(false);
    }, 400);
  };
  const dismissBar = () => {
    setBarHidden(true);
    setFlag(BAR_KEY, "never");
  };
  return { dismissWish, dismissBar };
}
