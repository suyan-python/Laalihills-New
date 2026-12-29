import { useEffect, useState } from "react";
import { Icon } from "../ui/Icon.jsx";
import { DELIVERY, CONTACT_EMAIL, money } from "../../services/catalog.js";
import { useBag } from "../../context/BagContext.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";
import { loadCheckoutConfig, startCheckout, postForm } from "../../services/checkout.js";
import { PRERENDER } from "../../services/prerender.js";

const METHOD_NAMES = { esewa: "eSewa", khalti: "Khalti" };

export default function CheckoutForm({ onBack }) {
  const { bag, subtotal, count } = useBag();
  const { bagStep } = useShopUi();
  const [config, setConfig] = useState(null); // null = loading, [] = payment off
  const [area, setArea] = useState("");
  const [method, setMethod] = useState("");
  const [customer, setCustomer] = useState({ name: "", email: "", phone: "", address: "", city: "" });
  const [isGift, setIsGift] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (PRERENDER) return;
    let live = true;
    loadCheckoutConfig()
      .then((cfg) => {
        if (!live) return;
        setConfig(cfg);
        setMethod(cfg.methods[0] || "");
      })
      .catch(() => {
        if (live) setConfig({ methods: [], test: true });
      });
    return () => { live = false; };
  }, []);

  const methods = config?.methods || [];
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
      });
      if (result.action && result.fields) postForm(result.action, result.fields);
      else if (result.redirect) location.assign(result.redirect);
      else throw new Error("The payment could not start. Please try again.");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form
      className="drawer__step checkout"
      data-step="checkout"
      id="checkout"
      hidden={bagStep !== "checkout"}
      onSubmit={submit}
    >
      <p className="notice" id="co-off" hidden={config === null || methods.length > 0}>
        Online payment is not switched on here yet. To order, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p className="note co-guest">No account needed.</p>
      <p className="label">Delivery</p>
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
        We deliver in Nepal. For another country, <a href={`mailto:${CONTACT_EMAIL}`}>write to us</a> first.
      </p>
      <label className="check">
        <input type="checkbox" name="isGift" id="is-gift" checked={isGift} onChange={(e) => setIsGift(e.target.checked)} />{" "}
        <Icon name="gift" />
        {" It is a gift. Add a note card"}
      </label>
      <div className="gift-note" hidden={!isGift}>
        <label className="gift-card">
          <img src="/assets/logo/name_bloom.svg" alt="" width="28" height="28" />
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
          <span className="count" id="msg-count">{`${message.length} / 240`}</span>
        </label>
        <p className="note" id="msg-how">
          Your words go on a card inside the parcel. Sending it straight to them? Put their name, phone and address above.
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
              onChange={() => setMethod(id)}
            />
            <span>{METHOD_NAMES[id] || id}</span>
          </label>
        ))}
      </fieldset>
      <div className="drawer__foot">
        <p className="sum sum--part">
          <span>Your bag</span>
          <span id="co-bag">{money(subtotal)}</span>
        </p>
        <p className="sum sum--part">
          <span>Delivery</span>
          <span id="co-delivery">{area ? money(delivery) : "Choose where to"}</span>
        </p>
        <p className="sum">
          <span>Total</span>
          <strong id="co-sub">{money(total)}</strong>
        </p>
        <p className="note" id="co-how" hidden={methods.length === 0}>
          You will finish on the payment page, then come back here.
        </p>
        <p className="note co-test" id="co-test" hidden={!config?.test || methods.length === 0}>
          This is a test. No real money moves.
        </p>
        <p className="co-error" id="co-error" role="alert" hidden={!error}>{error}</p>
        <button className="btn btn--block" type="submit" disabled={busy || methods.length === 0 || count === 0}>
          {busy ? "Starting payment" : "Pay now"}
        </button>
        <button className="link" type="button" onClick={onBack}>Back to bag</button>
      </div>
    </form>
  );
}
