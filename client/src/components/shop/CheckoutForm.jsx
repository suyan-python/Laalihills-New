import { useEffect, useRef, useState } from "react";
import { Icon } from "../ui/Icon.jsx";
import { DELIVERY, CONTACT_EMAIL, money } from "../../services/catalog.js";
import { readJson, writeJson } from "../../services/storage.js";
import { useBag } from "../../context/BagContext.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";
import { loadCheckoutConfig, startCheckout } from "../../services/checkout.js";
import { PRERENDER } from "../../services/prerender.js";

const METHOD_NAMES = { online: "Pay online", cod: "Cash on delivery" };
const METHOD_NOTES = {
  online: "Scan a QR code and pay from your bank or wallet app",
  cod: "Pay in cash when your order arrives",
};

const blankCustomer = { name: "", email: "", phone: "", address: "", city: "" };
const cleanCustomer = (saved) =>
  Object.fromEntries(
    Object.keys(blankCustomer).map((k) => [
      k,
      String(saved?.[k] || "").slice(0, 200),
    ]),
  );

export default function CheckoutForm({ onBack }) {
  const { bag, subtotal, count, clear } = useBag();
  const { bagStep, setBagStep, setDone } = useShopUi();
  const [config, setConfig] = useState(null); // null = loading
  const [area, setArea] = useState("");
  const [method, setMethod] = useState("");
  const [customer, setCustomer] = useState(blankCustomer);
  const [isGift, setIsGift] = useState(false);
  const [message, setMessage] = useState("");
  const [ref, setRef] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const qrRef = useRef(null);

  useEffect(() => {
    if (PRERENDER) return;
    let live = true;
    loadCheckoutConfig()
      .then((cfg) => {
        if (!live) return;
        setConfig(cfg);
      })
      .catch(() => {
        if (live) setConfig({ methods: [], qr: "" });
      });
    // Remember the last delivery details on this device so returning shoppers do not retype them.
    const saved = readJson("lh-checkout", null);
    if (saved && typeof saved === "object") setCustomer(cleanCustomer(saved));
    return () => {
      live = false;
    };
  }, []);

  const methods = config?.methods || [];
  const qr = config?.qr || "/assets/pay/qr.svg";
  const online = method === "online";
  const cod = method === "cod";

  // Bring the sliding QR panel into view on small screens so it is not left below the fold.
  useEffect(() => {
    if (!online || !qrRef.current) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frame = requestAnimationFrame(() => {
      qrRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [online]);
  const delivery = DELIVERY[area]?.price || 0;
  const total = subtotal + delivery;
  const field = (k) => ({
    value: customer[k],
    onChange: (e) => setCustomer((c) => ({ ...c, [k]: e.target.value })),
  });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!count) return setError("Your bag is empty.");
    if (!area) return setError("Please choose where we are delivering.");
    if (!method) return setError("Please choose how you would like to pay.");
    setBusy(true);
    try {
      const result = await startCheckout({
        items: bag,
        area,
        method,
        customer,
        gift: isGift,
        message: isGift ? message : null,
        ref: online ? ref.trim() : undefined,
      });
      const order = result.order;
      if (!order?.id)
        throw new Error("The order could not be placed. Please try again.");
      writeJson("lh-checkout", cleanCustomer(customer));
      clear();
      setDone({
        title: "Order placed.",
        text: "Your order is ",
        order: order.id,
        after: online
          ? ` for ${money(total)}. We are matching your payment by hand and will write to you as soon as it is confirmed, then pack and send it.`
          : ` for ${money(total)}. Please have the amount ready in cash when it arrives. We will write to you when it leaves us.`,
      });
      setBusy(false);
      setError("");
      setMethod("");
      setRef("");
      setIsGift(false);
      setMessage("");
      setBagStep("done");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const buttonText = busy
    ? "Placing order"
    : online
      ? "I have paid, place order"
      : cod
        ? "Place order, pay on delivery"
        : "Place order";

  return (
    <form
      className="drawer__step checkout"
      data-step="checkout"
      id="checkout"
      hidden={bagStep !== "checkout"}
      onSubmit={submit}
    >
      <p
        className="notice"
        id="co-off"
        hidden={config === null || methods.length > 0}
      >
        {"Checkout is not available right now. To order, write to "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p className="note co-guest">
        No account needed. We only use these details for this order.
      </p>
      <p className="label">Contact</p>
      <label>
        Full name
        <input
          name="name"
          autoComplete="name"
          autoCapitalize="words"
          autoCorrect="off"
          enterKeyHint="next"
          required
          {...field("name")}
        />
      </label>
      <label>
        Email
        <input
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="next"
          required
          {...field("email")}
        />
      </label>
      <label>
        Phone
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          autoCorrect="off"
          enterKeyHint="next"
          required
          {...field("phone")}
        />
      </label>
      <p className="label">Delivery address</p>
      <label>
        Address
        <input
          name="address"
          autoComplete="street-address"
          autoCapitalize="words"
          enterKeyHint="next"
          required
          {...field("address")}
        />
      </label>
      <label>
        City or town
        <input
          name="city"
          autoComplete="address-level2"
          autoCapitalize="words"
          enterKeyHint="done"
          required
          {...field("city")}
        />
      </label>
      <fieldset className="pay" id="areas">
        <legend className="label">Deliver to</legend>
        {Object.entries(DELIVERY).map(([id, a]) => (
          <label className="pay__opt" key={id}>
            <input
              type="radio"
              name="area"
              value={id}
              required
              checked={area === id}
              onChange={() => setArea(id)}
            />
            <span>{a.name}</span>
            <span className="price">{money(a.price)}</span>
          </label>
        ))}
      </fieldset>
      <p className="note">
        {"We deliver in Nepal. For another country, "}
        <a href={`mailto:${CONTACT_EMAIL}`}>write to us</a>
        {" first."}
      </p>
      <label className="check">
        <input
          type="checkbox"
          name="isGift"
          id="is-gift"
          checked={isGift}
          onChange={(e) => setIsGift(e.target.checked)}
        />{" "}
        <Icon name="gift" />
        {" It is a gift. Add a note card"}
      </label>
      <div className="gift-note" hidden={!isGift}>
        <label className="gift-card">
          <img
            src="/assets/logo/name_bloom.svg"
            alt=""
            width="28"
            height="28"
          />
          <span>Your note</span>
          <textarea
            name="message"
            rows="3"
            maxLength="240"
            autoCapitalize="sentences"
            placeholder="From the hills, to you."
            aria-describedby="msg-count msg-how"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <span
            className="count"
            id="msg-count"
          >{`${message.length} / 240`}</span>
        </label>
        <p className="note" id="msg-how">
          Your words go on a card inside the parcel. Sending it straight to
          them? Put their name, phone and address above.
        </p>
      </div>

      <fieldset className="pay" id="pay-methods" hidden={methods.length === 0}>
        <legend className="label">Pay with</legend>

        {methods.map((id) => (
          <label className="pay__opt" key={id}>
            <input
              type="radio"
              name="method"
              value={id}
              required
              checked={method === id}
              onChange={() => {
                setMethod(id);
                setError("");
              }}
            />

            <span className="pay__opt-text">
              <p>{METHOD_NAMES[id] || id}</p>
              <span className="note">{METHOD_NOTES[id] || ""}</span>
            </span>
          </label>
        ))}

        {/* ONLINE PAYMENT */}
        <div className="qr-pay" id="pay-qr" ref={qrRef} hidden={!online}>
          <div className="qr-pay__top">
            <div className="qr-pay__details">
              <p className="qr-pay__amount">
                <span className="label">Amount to pay</span>
                <strong>{area ? money(total) : "Choose an area"}</strong>
              </p>

              <p className="note">Including delivery charges</p>
            </div>

            <figure className="qr-pay__code">
              <img
                src={qr}
                alt="Payment QR code. Scan with your bank or wallet app."
                width="240"
                height="240"
                decoding="async"
              />
              <figcaption>Scan to pay</figcaption>
            </figure>
          </div>

          <ol className="qr-pay__steps">
            <li>Open your bank or wallet app and scan the QR code.</li>
            <li>Pay the exact amount shown.</li>
            <li>Enter your transaction reference below.</li>
          </ol>

          <label className="payment-ref">
            Payment reference <span className="note">(optional)</span>
            <input
              name="paymentRef"
              autoComplete="off"
              autoCapitalize="characters"
              autoCorrect="off"
              spellCheck={false}
              maxLength={80}
              placeholder="Transaction ID or last 4 digits"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
            />
          </label>

          <p className="note">
            We check each online payment by hand before packing. The reference
            helps us match it faster.
          </p>
        </div>

        {/* CASH ON DELIVERY */}
        <p className="note pay-note" hidden={!cod}>
          Pay in cash when your order arrives. Our delivery partner collects it
          at the door.
        </p>
      </fieldset>

      <div className="drawer__foot">
        <p className="sum sum--part">
          <span>{`Your bag (${count})`}</span>
          <span id="co-bag">{money(subtotal)}</span>
        </p>
        <p className="sum sum--part">
          <span>Delivery</span>
          <span id="co-delivery">
            {area ? money(delivery) : "Choose where to"}
          </span>
        </p>
        <p className="sum">
          <span>Total</span>
          <strong id="co-sub">{area ? money(total) : "—"}</strong>
        </p>
        <p className="note co-pay-note" hidden={online || cod}>
          Choose how you would like to pay above.
        </p>
        <p className="co-error" id="co-error" role="alert" hidden={!error}>
          {error}
        </p>
        <button
          className="btn btn--block"
          type="submit"
          disabled={busy || methods.length === 0 || count === 0}
        >
          {buttonText}
        </button>
        <button className="link" type="button" onClick={onBack}>
          Back to bag
        </button>
      </div>
    </form>
  );
}
