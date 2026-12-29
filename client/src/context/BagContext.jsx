import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { FOR_SALE } from "../services/catalog.js";
import { readJson, writeJson } from "../services/storage.js";

const BagContext = createContext(null);

const cleanBag = (raw) => {
  const out = {};
  for (const [id, qty] of Object.entries(raw && typeof raw === "object" ? raw : {})) {
    if (Object.hasOwn(FOR_SALE, id) && Number.isInteger(qty) && qty > 0)
      out[id] = Math.min(20, qty);
  }
  return out;
};

export function BagProvider({ children }) {
  const [bag, setBag] = useState(() => cleanBag(readJson("lh-bag", {})));
  const [bump, setBump] = useState(0);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  useEffect(() => writeJson("lh-bag", bag), [bag]);

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3600);
  }, []);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const setQty = useCallback((id, q) => {
    const next = Math.max(0, Math.min(20, Math.floor(q) || 0));
    setBag((prev) => {
      const copy = { ...prev };
      if (next && Object.hasOwn(FOR_SALE, id)) copy[id] = next;
      else delete copy[id];
      return copy;
    });
  }, []);

  const add = useCallback(
    (id, q = 1) => {
      if (!Object.hasOwn(FOR_SALE, id)) return;
      setBag((prev) => ({ ...prev, [id]: Math.min(20, (prev[id] || 0) + q) }));
      setBump((n) => n + 1);
      showToast(`${FOR_SALE[id].name} is in your bag.`);
    },
    [showToast],
  );

  const clear = useCallback(() => setBag({}), []);
  const count = Object.values(bag).reduce((a, b) => a + b, 0);
  const subtotal = Object.entries(bag).reduce(
    (s, [id, q]) => s + (FOR_SALE[id] ? FOR_SALE[id].price * q : 0),
    0,
  );

  const value = useMemo(
    () => ({ bag, count, subtotal, add, setQty, clear, bump, toast, showToast }),
    [bag, count, subtotal, add, setQty, clear, bump, toast, showToast],
  );
  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside BagProvider");
  return ctx;
}
