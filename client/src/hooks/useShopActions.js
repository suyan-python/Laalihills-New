import { useEffect } from "react";
import { useBag } from "../context/BagContext.jsx";
import { useShopUi } from "../context/ShopUiContext.jsx";

// Home page's small interactions, in one place as in the original: add to bag, quick view, the seven, the bag.
export default function useShopActions() {
  const { add } = useBag();
  const { openQuick, openBag, showCast } = useShopUi();

  useEffect(() => {
    const onClick = (e) => {
      const t = e.target.closest(
        "[data-add],button[data-open],[data-cast],[data-card],[data-bag-open]",
      );
      if (!t) return;
      const d = t.dataset;

      if (d.cast) {
        if (t.closest("#strip")) return; // CastStrip handles its own tab
        showCast(d.cast);
        const w = t.closest(".who");
        if (w) {
          const y = t.getBoundingClientRect().top;
          w.querySelector(".who__open")?.focus({ preventScroll: true });
          if (innerWidth < 1024) {
            scrollBy({ top: w.getBoundingClientRect().top - y, behavior: "instant" });
            w.scrollIntoView();
          }
        }
        return;
      }
      if (d.bagOpen !== undefined) { openBag(); return; }
      if (d.add && !t.closest("#quick")) { add(d.add); return; }
      if (d.open) { openQuick(d.open); return; }
      if (
        d.card &&
        !e.target.closest("button, a, input, label") &&
        getSelection().isCollapsed
      ) {
        openQuick(d.card);
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [add, openQuick, openBag, showCast]);
}
