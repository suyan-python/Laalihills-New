import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { readFlag } from "../services/storage.js";

const LAST_DAY = new Date(2027, 0, 15, 23, 59).getTime();
const BAR_KEY = "lh-bar-2026";
const WISH_KEY = "lh-wish-2026";

const ShopUiContext = createContext(null);

export function ShopUiProvider({ children }) {
  const [quickId, setQuickId] = useState(null);
  const [bagStep, setBagStep] = useState("bag"); // bag | checkout | done
  const [bagOpen, setBagOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [done, setDone] = useState({ title: "Thank you.", text: "", order: "", after: "" });
  const [castId, setCastId] = useState("maruni");
  const [finder, setFinder] = useState("family");
  const [barHidden, setBarHidden] = useState(() => Date.now() > LAST_DAY || readFlag(BAR_KEY));
  const [wishHidden, setWishHidden] = useState(true);
  const [wishGoing, setWishGoing] = useState(false);

  const openQuick = useCallback((id) => setQuickId(id), []);
  const closeQuick = useCallback(() => setQuickId(null), []);
  const openBag = useCallback((step = "bag") => {
    setBagStep(step);
    setBagOpen(true);
  }, []);
  const closeBag = useCallback(() => setBagOpen(false), []);

  const value = useMemo(
    () => ({
      quickId,
      openQuick,
      closeQuick,
      bagStep,
      setBagStep,
      bagOpen,
      openBag,
      closeBag,
      notice,
      setNotice,
      done,
      setDone,
      castId,
      showCast: setCastId,
      finder,
      showFor: setFinder,
      barHidden,
      setBarHidden,
      wishHidden,
      setWishHidden,
      wishGoing,
      setWishGoing,
    }),
    [
      quickId, openQuick, closeQuick, bagStep, bagOpen, openBag, closeBag,
      notice, done, castId, finder, barHidden, wishHidden, wishGoing,
    ],
  );
  return <ShopUiContext.Provider value={value}>{children}</ShopUiContext.Provider>;
}

export function useShopUi() {
  const ctx = useContext(ShopUiContext);
  if (!ctx) throw new Error("useShopUi must be used inside ShopUiProvider");
  return ctx;
}
