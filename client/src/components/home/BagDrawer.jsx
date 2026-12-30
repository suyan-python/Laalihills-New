import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../ui/Icon.jsx";
import { DELIVERY, money } from "../../services/catalog.js";
import { useBag } from "../../context/BagContext.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";
import BagLines from "../shop/BagLines.jsx";
import CheckoutForm from "../shop/CheckoutForm.jsx";

export default function BagDrawer() {
  const { count, subtotal } = useBag();
  const {
    bagOpen, closeBag, bagStep, setBagStep, notice, setNotice, done,
  } = useShopUi();
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (bagOpen && !dlg.open) dlg.showModal();
    if (!bagOpen && dlg.open) dlg.close();
  }, [bagOpen]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onCancel = () => closeBag();
    const onClick = (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        closeBag();
    };
    dlg.addEventListener("cancel", onCancel);
    dlg.addEventListener("click", onClick);
    return () => {
      dlg.removeEventListener("cancel", onCancel);
      dlg.removeEventListener("click", onClick);
    };
  }, [closeBag]);

  const titles = { bag: "Your bag", checkout: "Checkout", done: "Your order" };

  return (
    <dialog className="drawer" id="bag" aria-labelledby="bag-title" ref={ref}>
      <div className="drawer__head">
        <h2 id="bag-title" className="h2">{titles[bagStep]}</h2>
        <button className="x" type="button" onClick={closeBag} aria-label="Close bag">
          <Icon name="close" />
        </button>
      </div>
      <div className="drawer__step" data-step="bag" hidden={bagStep !== "bag"}>
        <p className="notice" id="bag-notice" role="status" hidden={!notice}>
          {notice}
        </p>
        <ul className="bag-list" id="bag-list"><BagLines /></ul>
        <div className="bag-empty" id="bag-empty" hidden={count > 0}>
          <p>Your bag is empty. The hills can wait.</p>
          <Link className="btn btn--line" to="/#shop" onClick={closeBag}>
            Find a coffee or a tea
          </Link>
        </div>
        <div className="drawer__foot" id="bag-foot" hidden={count === 0}>
          <p className="sum">
            <span>Subtotal</span>
            <strong id="bag-sub">{money(subtotal)}</strong>
          </p>
          <p className="note">
            We deliver across Nepal. <span id="bag-delivery">
              {`Delivery is ${money(DELIVERY.valley.price)} in the Kathmandu Valley and ${money(DELIVERY.outside.price)} outside it.`}
            </span>{" "}
            <Link to="/shipping" onClick={closeBag}>Shipping</Link>
          </p>
          <button
            className="btn btn--block"
            type="button"
            onClick={() => { setNotice(""); setBagStep("checkout"); }}
          >
            Checkout
          </button>
          <p className="note">
            No login needed. Next, tell us where to send it. <Link to="/help" onClick={closeBag}>Questions?</Link>
          </p>
        </div>
      </div>
      <CheckoutForm onBack={() => { setNotice(""); setBagStep("bag"); }} />
      <div className="drawer__step done" data-step="done" hidden={bagStep !== "done"} aria-live="polite">
        <img src="/assets/logo/seal_red.webp" alt="" width="160" height="160" />
        <h3 className="h2" id="done-title">{done.title}</h3>
        <p id="done-text">
          {done.text}
          {done.order && <span className="key">{done.order}</span>}
          {done.after}
        </p>
        <button className="btn btn--block" type="button" onClick={closeBag}>
          Back to the hills
        </button>
      </div>
    </dialog>
  );
}
