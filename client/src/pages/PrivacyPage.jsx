import { Link } from "react-router-dom";

export default function PrivacyPage() {
  return (
    <>
      <main id="main" className="page">
        <header className="wrap page-head">
          <p className="label">Help</p>
          <h1 className="display">Privacy</h1>
          <p className="lead">
            We collect what we need to send your order, and nothing more.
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
                <Link to="/returns">Returns</Link>
              </li>
              <li>
                <Link to="/privacy" aria-current="page">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
          </nav>
          <article className="prose">
            <h2>What we collect</h2>
            <ul>
              <li>
                When you order: your name, email, phone number, delivery
                address, what you ordered and any gift message.
              </li>
              <li>
                When you write to us: your email address and what you tell us.
              </li>
            </ul>
            <h2>What we do not collect</h2>
            <ul>
              <li>
                We never see your bank or wallet login, PIN or balance. You scan
                our payment QR in your own bank or wallet app; we see only that
                a payment arrived, its amount and any reference you send us.
              </li>
              <li>
                This site has no advertising trackers and sets no cookies of its
                own.
              </li>
            </ul>
            <h2>What stays on your device</h2>
            <p>
              Your bag and the delivery details you last used are kept in your
              own browser so they are there when you come back. The bag is
              cleared when you order. You can clear both at any time by clearing
              this site's data in your browser.
            </p>
            <p>
              The typefaces on this site are served from this site itself, so no
              font requests go to other hosts.
            </p>
            <h2>What we use it for</h2>
            <ul>
              <li>To pack and deliver your order, and to tell you about it.</li>
              <li>To answer you when you write to us.</li>
              <li>To keep the records that tax and accounting law require.</li>
            </ul>
            <p>We do not send marketing email unless you ask for it.</p>
            <h2>Who we share it with</h2>
            <ul>
              <li>
                The delivery company: your name, phone number and address.
              </li>
              <li>
                The service that sends our order emails: your email address and
                the order.
              </li>
              <li>
                Your bank or wallet: when you pay online, the payment is handled
                in your own app under its terms. We receive only the amount and
                the reference.
              </li>
              <li>The authorities, where the law requires it.</li>
            </ul>
            <p>We do not sell your details to anyone.</p>
            <h2>How long we keep it</h2>
            <p>
              We keep order records for as long as tax and accounting law
              requires, then delete them. Messages are kept until the matter is
              closed.
            </p>
            <h2>Your choices</h2>
            <p>
              {
                "You can ask to see, correct or delete what we hold about you. Write to "
              }
              <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>.
            </p>
            <h2>Changes</h2>
            <p>
              If this policy changes, we update this page and the date below.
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
