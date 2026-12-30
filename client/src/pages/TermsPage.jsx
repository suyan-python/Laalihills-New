import { Link } from "react-router-dom";

export default function TermsPage() {
  return (
    <>
      <main id="main" className="page">
        <header className="wrap page-head">
          <p className="label">Help</p>
          <h1 className="display">Terms</h1>
          <p className="lead">The plain terms for ordering from us.</p>
        </header>
        <div className="wrap legal">
          <nav className="legal__nav" aria-label="Policies">
            <ul>
              <li>
                <Link to="/help">Help and contact</Link>
              </li>
              <li>
                <Link to="/shipping">Shipping</Link>
              </li>
              <li>
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy</Link>
              </li>
              <li>
                <Link to="/terms" aria-current="page">
                  Terms
                </Link>
              </li>
            </ul>
          </nav>
          <article className="prose">
            <h2>Who we are</h2>
            <p>
              {"Laali Hills, Kathmandu, Nepal. Write to us at "}
              <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>.
            </p>
            <h2>Orders</h2>
            <p>
              Your order is placed when you complete checkout. Online payments
              are confirmed once we match your payment; cash-on-delivery orders
              are ready to pack at once. If we cannot fill your order, for
              example because a lot has sold out or a price was shown wrongly,
              we will tell you and refund you in full.
            </p>
            <h2>Prices</h2>
            <p>
              Prices are in Nepali rupees. The delivery charge is shown at
              checkout and is part of the total, before you pay.
            </p>
            <h2>Payment</h2>
            <p>
              You can pay online by scanning our payment QR, or pay in cash on
              delivery. For online payments, add your order number or
              transaction reference at checkout so we can match your payment.
              Your bank or wallet's own terms apply to the payment itself.
            </p>
            <h2>What we sell</h2>
            <p>
              Coffee and tea are grown, not manufactured. Each harvest differs a
              little, and the district, altitude and harvest on the pack tell
              you what is inside. Colours on a screen may not match the pack
              exactly.
            </p>
            <h2>Delivery and returns</h2>
            <p>
              {"See "}
              <Link to="/shipping">Shipping</Link>
              {" and "}
              <Link to="/returns">Returns</Link>. They are part of these terms.
            </p>
            <h2>Corporate and hotel orders</h2>
            <p>
              Corporate gifts and hotel programmes are quoted by email, and the
              quote sets the terms for that order.
            </p>
            <h2>Our name and pictures</h2>
            <p>
              The Laali Hills name, the mark, the characters, the words and the
              pictures on this site belong to Laali Hills. Please ask before you
              use them.
            </p>
            <h2>If something goes wrong</h2>
            <p>
              We will always try to put it right. As far as the law allows, our
              responsibility for any order is limited to what you paid for it.
            </p>
            <h2>The law that applies</h2>
            <p>These terms are governed by the laws of Nepal.</p>
            <h2>Changes</h2>
            <p>
              If these terms change, we update this page and the date below. The
              terms on the day you order are the ones that apply to that order.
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
