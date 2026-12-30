import { Link } from "react-router-dom";

export default function ShippingPage() {
  return (
    <>
      <main id="main" className="page">
        <header className="wrap page-head">
          <p className="label">Help</p>
          <h1 className="display">Shipping</h1>
          <p className="lead">
            How your order leaves the hills and reaches your door.
          </p>
        </header>
        <div className="wrap legal">
          <nav className="legal__nav" aria-label="Policies">
            <ul>
              <li>
                <Link to="/help">Help and contact</Link>
              </li>
              <li>
                <Link to="/shipping" aria-current="page">
                  Shipping
                </Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
          </nav>
          <article className="prose">
            <figure className="prose__pic par">
              <img
                src="/assets/img/ship_open.webp?v=16"
                alt="A woman lifts a red Laali Hills gift box out of its kraft mailer at her kitchen counter, tissue paper inside"
                width="2000"
                height="1125"
                loading="lazy"
              />
            </figure>
            <h2>Where we deliver</h2>
            <p>
              {
                "We deliver across Nepal. For an address outside Nepal, write to "
              }
              <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>
              {
                " before you order and we will tell you whether we can send it, how long it takes and what it costs."
              }
            </p>
            <h2>When it arrives</h2>
            <ul>
              <li>
                We pack online-paid orders once payment is confirmed, and
                cash-on-delivery orders within two working days.
              </li>
              <li>
                Kathmandu Valley: one to three working days after it leaves us.
              </li>
              <li>
                The rest of Nepal: three to seven working days after it leaves
                us.
              </li>
            </ul>
            <p>
              Festivals, strikes and weather on hill roads can add days. If your
              order is late, write to us with your order number and we will find
              it.
            </p>
            <h2>What delivery costs</h2>
            <p>
              There is one charge for the Kathmandu Valley and one for the rest
              of Nepal. You see it at checkout, before you pay.
            </p>
            <h2>Paying on delivery</h2>
            <p>
              Cash on delivery is available across Nepal. Pay our delivery
              partner when your parcel arrives.
            </p>
            <h2>How it is packed</h2>
            <p>
              Orders travel in a mailer closed with printed tape. Gift boxes
              close with the seal, and you can add a message card at checkout.
            </p>
            <h2>Gifts sent to someone else</h2>
            <p>
              Enter the address of the person receiving the gift at checkout.
            </p>
            <h2>If something goes wrong</h2>
            <p>
              {"If a parcel arrives damaged or does not arrive, see "}
              <Link to="/returns">Returns</Link>
              {" or write to "}
              <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>.
            </p>
            <p className="note" style={{ marginTop: "56px" }}>
              Last updated 27 November 2026.
            </p>
          </article>
        </div>
      </main>
    </>
  );
}
