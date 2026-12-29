import { Link } from "react-router-dom";


export default function PrivacyPage() {
  return (
    <>
      <main id="main" className="page">
        <header className="wrap page-head">
          <p className="label">Help</p>
          <h1 className="display">Privacy</h1>
          <p className="lead">We collect what we need to send your order, and nothing more.</p>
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
                <Link to="/privacy" aria-current="page">Privacy</Link>
              </li>
              <li>
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
          </nav>
          <article className="prose">
            <h2>What we collect</h2>
            <ul>
              <li>When you order: your name, email, phone number, delivery address, what you ordered and any gift message.</li>
              <li>When you write to us: your email address and what you tell us.</li>
            </ul>
            <h2>What we do not collect</h2>
            <ul>
              <li>We never see your eSewa or Khalti login, PIN or balance. You pay on their pages. They tell us only that the payment went through, the amount and a reference number.</li>
              <li>This site has no advertising trackers and sets no cookies of its own.</li>
            </ul>
            <h2>What stays on your device</h2>
            <p>Your bag is kept in your own browser so it is still there when you come back. It is cleared when you pay, and you can clear it yourself by emptying the bag.</p>
            <p>The typefaces on this site are loaded from Google Fonts, so Google receives your IP address when the page loads, as any website does.</p>
            <h2>What we use it for</h2>
            <ul>
              <li>To pack and deliver your order, and to tell you about it.</li>
              <li>To answer you when you write to us.</li>
              <li>To keep the records that tax and accounting law require.</li>
            </ul>
            <p>We do not send marketing email unless you ask for it.</p>
            <h2>Who we share it with</h2>
            <ul>
              <li>The delivery company: your name, phone number and address.</li>
              <li>The service that sends our order emails: your email address and the order.</li>
              <li>eSewa or Khalti: the order amount and reference, so you can pay. Khalti also gets your name, email and phone number.</li>
              <li>The authorities, where the law requires it.</li>
            </ul>
            <p>We do not sell your details to anyone.</p>
            <h2>How long we keep it</h2>
            <p>We keep order records for as long as tax and accounting law requires, then delete them. Messages are kept until the matter is closed.</p>
            <h2>Your choices</h2>
            <p>
{"You can ask to see, correct or delete what we hold about you. Write to "}
              <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>
.
            </p>
            <h2>Changes</h2>
            <p>If this policy changes, we update this page and the date below.</p>
            <p className="note" style={{ marginTop: "56px" }}>Last updated 27 December 2026.</p>
          </article>
        </div>
      </main>

    </>
  );
}
