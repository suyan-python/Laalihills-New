import { Link } from "react-router-dom";

export default function ReturnsPage() {
  return (
    <>
      <main id="main" className="page">
        <header className="wrap page-head">
          <p className="label">Help</p>
          <h1 className="display">Returns</h1>
          <p className="lead">
            If your order is not right, we will put it right.
          </p>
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
                <Link to="/returns" aria-current="page">
                  Returns
                </Link>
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
                src="/assets/img/giftset.webp?v=16"
                alt="An open red gift box with a tea tin and a pouch of Muuiya, seen from above, its plain red lid beside it"
                width="2000"
                height="2000"
                loading="lazy"
              />
            </figure>
            <h2>Damaged, wrong or missing</h2>
            <p>
              {"Write to "}
              <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>
              {
                " within seven days of delivery with your order number and a photo. We will send a replacement or refund you, whichever you prefer."
              }
            </p>
            <h2>Changed your mind</h2>
            <p>
              Coffee and tea are food, so we can only take back packs that are
              unopened and still sealed. Write to us within seven days of
              delivery and we will tell you where to send them. The cost of
              sending them back is yours.
            </p>
            <p>
              We cannot take back opened packs, or gift sets that have been
              opened.
            </p>
            <h2>Refunds</h2>
            <p>
              Refunds for online payments go back to the account you paid from.
              For cash-on-delivery orders we refund in cash or by bank transfer.
              In both cases, refunds are usually sent within seven working days
              of our agreeing the refund.
            </p>
            <h2>Cancelling an order</h2>
            <p>
              Write to us as soon as you can. If the order has not left us yet,
              we cancel it and refund you in full.
            </p>
            <h2>If the gift was for you</h2>
            <p>
              If you received a Laali Hills gift and something is wrong with it,
              write to us too. We will sort it out without troubling the person
              who sent it.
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
