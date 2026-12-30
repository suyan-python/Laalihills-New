import { Link } from "react-router-dom";


export default function HelpPage() {
  return (
    <>
      <main id="main" className="page">
        <header className="wrap page-head">
          <p className="label">Help</p>
          <h1 className="display">How can we help?</h1>
          <p className="lead">Tell us who it is for. We will help you choose.</p>
        </header>
        <div className="wrap legal">
          <nav className="legal__nav" aria-label="Policies">
            <ul>
              <li>
                <Link to="/help" aria-current="page">Help and contact</Link>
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
                <Link to="/terms">Terms</Link>
              </li>
            </ul>
          </nav>
          <article className="prose">
            <section className="write" id="write" aria-labelledby="write-t">
              <h2 id="write-t">Write to us</h2>
              <p>
{"Pick one and your email opens, ready to write. Or use "}
                <a href="mailto:hello@laalihills.com">hello@laalihills.com</a>
.
              </p>
              <ul className="write__to">
                <li>
                  <a href="mailto:hello@laalihills.com?subject=Help%20me%20choose">
                    <svg aria-hidden="true">
                      <use href="#lh-coffee"></use>
                    </svg>
                    <span>
                      <b>Help me choose</b>
For you, or for someone else
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@laalihills.com?subject=My%20order">
                    <svg aria-hidden="true">
                      <use href="#lh-bag"></use>
                    </svg>
                    <span>
                      <b>About my order</b>
Have your order number ready
                    </span>
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@laalihills.com?subject=Corporate%20gifts">
                    <svg aria-hidden="true">
                      <use href="#lh-gift"></use>
                    </svg>
                    <span>
                      <b>Companies and hotels</b>
Ask for a quote
                    </span>
                  </a>
                </li>
              </ul>
            </section>
            <section className="faq" id="coffee" aria-labelledby="coffee-t">
              <h2 id="coffee-t">
                <img src="/assets/spot/jhakri.webp?v=14" alt="" width="64" height="64" loading="lazy" />
Coffee
              </h2>
              <details>
                <summary>Which coffee is which?</summary>
                <p>
{"Jhakri is the dark roast, Maruni the medium and Muuiya the light. All three are Arabica from Gulmi and Syangja, grown between 1,300 and 1,450 metres. "}
                  <Link to="/#coffee">See the coffee</Link>
                </p>
              </details>
              <details>
                <summary>Do I need a grinder?</summary>
                <p>For the pouches, yes. They hold 250 g of whole beans. If you do not have a grinder, choose the Muuiya drip bags: ten measured bags, and all you add is hot water.</p>
              </details>
            </section>
            <section className="faq" id="tea" aria-labelledby="tea-t">
              <h2 id="tea-t">
                <img src="/assets/spot/raani.webp?v=14" alt="" width="64" height="64" loading="lazy" />
Tea
              </h2>
              <details>
                <summary>Which tea is which?</summary>
                <p>
{"Raani is black, Ani is white, Kala is oolong and Vaidya is herbal. They come from Ilam, Dhankuta and Panchthar, between 1,500 and 1,850 metres. "}
                  <Link to="/#tea">See the tea</Link>
                </p>
              </details>
              <details>
                <summary>What is first flush?</summary>
                <p>The first picking of the year, in spring, when the leaves are young.</p>
              </details>
            </section>
            <section className="faq" id="gifts" aria-labelledby="gifts-t">
              <h2 id="gifts-t">
                <img src="/assets/spot/muuiya.webp?v=14" alt="" width="64" height="64" loading="lazy" />
Gifts
              </h2>
              <details>
                <summary>Can I choose what goes inside?</summary>
                <p>
{"In the hero and classic gift sets, yes. You choose one of the seven to go in with the tin. The coffee box, the tea box and the tasting set come already filled. "}
                  <Link to="/#gifts">See the gifts</Link>
                </p>
              </details>
              <details>
                <summary>Can I add a note?</summary>
                <p>Yes. At checkout, tick “It is a gift” and write your words. They go on a card inside the parcel.</p>
              </details>
              <details>
                <summary>Can you send it straight to them?</summary>
                <p>Yes. At checkout, put in their name, phone number and address.</p>
              </details>
              <details>
                <summary>Do you make gifts for companies and hotels?</summary>
                <p>
{"Yes. "}
                  <a href="mailto:hello@laalihills.com?subject=Corporate%20gifts">Write to us</a>
{" and we will send you a quote."}
                </p>
              </details>
            </section>
            <section className="faq" id="orders" aria-labelledby="orders-t">
              <h2 id="orders-t">
                <img src="/assets/spot/vaidya.webp?v=14" alt="" width="64" height="64" loading="lazy" />
Orders and delivery
              </h2>
              <details>
                <summary>Do I need an account?</summary>
                <p>No. You tell us where to send it, then you pay. There is nothing to sign up for.</p>
              </details>
              <details>
                <summary>How do I pay?</summary>
                <p>Scan our payment QR at checkout to pay online, or pay in cash when your order arrives.</p>
              </details>
              <details>
                <summary>What does delivery cost?</summary>
                <p>There is one charge for the Kathmandu Valley and one for the rest of Nepal. You see it at checkout, before you pay.</p>
              </details>
              <details>
                <summary>When will it arrive?</summary>
                <p>
{"We pack orders within two working days once an online payment is confirmed, or once a cash-on-delivery order is placed. After that it takes one to three working days in the Kathmandu Valley, and three to seven in the rest of Nepal. "}
                  <Link to="/shipping">More about shipping</Link>
                </p>
              </details>
              <details>
                <summary>Do you deliver outside Nepal?</summary>
                <p>Write to us before you order. We will tell you whether we can send it and what it costs.</p>
              </details>
              <details>
                <summary>Something is wrong with my order. What do I do?</summary>
                <p>
{"Write to us within seven days of delivery with your order number and a photo. We will replace it or refund you, whichever you prefer. "}
                  <Link to="/returns">More about returns</Link>
                </p>
              </details>
              <details>
                <summary>Can I cancel?</summary>
                <p>Write to us as soon as you can. If the order has not left us yet, we cancel it and refund you in full.</p>
              </details>
            </section>
            <section className="faq" id="the-seven" aria-labelledby="the-seven-t">
              <h2 id="the-seven-t">
                <img src="/assets/spot/maruni.webp?v=14" alt="" width="64" height="64" loading="lazy" />
The Seven
              </h2>
              <details>
                <summary>Who are The Seven?</summary>
                <p>
{"Seven characters drawn from life in the hills: Jhakri, Maruni, Muuiya, Raani, Ani, Kala and Vaidya. Each one gives a name to one coffee or tea. "}
                  <Link to="/#named-for-you">Meet The Seven</Link>
                </p>
              </details>
              <details>
                <summary>Are they real people?</summary>
                <p>No, they are drawn characters. The hills and the districts are real, and the place is on every pack.</p>
              </details>
            </section>
          </article>
        </div>
      </main>

    </>
  );
}
