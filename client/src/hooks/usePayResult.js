import { useEffect, useRef } from "react";
import { CONTACT_EMAIL } from "../services/catalog.js";
import { useBag } from "../context/BagContext.jsx";
import { useShopUi } from "../context/ShopUiContext.jsx";

// Back from eSewa or Khalti: the server already asked the provider and put the outcome in ?pay=.
export default function usePayResult() {
  const { clear } = useBag();
  const { openBag, setDone, setNotice } = useShopUi();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    const q = new URLSearchParams(location.search);
    const status = q.get("pay");
    if (!status) return;
    const order = (q.get("order") || "").replace(/[^\w-]/g, "");
    history.replaceState(null, "", location.pathname);

    if (status === "paid") {
      clear();
      setDone({
        title: "Thank you.",
        text: "Payment received for order ",
        order,
        after: ". Keep this number if you write to us about delivery.",
      });
      return openBag("done");
    }
    if (status === "checking") {
      setDone({
        title: "Almost there.",
        text: "Your payment for order ",
        order,
        after: ` is still being confirmed. If money left your account, keep this number and write to ${CONTACT_EMAIL}.`,
      });
      return openBag("done");
    }
    setNotice(
      status === "cancelled"
        ? "Payment was cancelled. Your bag is still here."
        : "The payment did not go through. Your bag is still here; please try again.",
    );
    openBag("bag");
  }, [clear, openBag, setDone, setNotice]);
}
