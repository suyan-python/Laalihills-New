
export default function HelpPage() {
  return (
    <>
      <main id={"main"} className={"page"}>
{"\n"}
        <header className={"wrap page-head"}>
{"\n  "}
          <p className={"label"}>{"Help"}</p>
{"\n  "}
          <h1 className={"display"}>{"How can we help?"}</h1>
{"\n  "}
          <p className={"lead"}>{"Tell us who it is for. We will help you choose."}</p>
{"\n"}
        </header>
{"\n"}
        <div className={"wrap legal"}>
{"\n  "}
          <nav className={"legal__nav"} aria-label={"Policies"}>
{"\n    "}
            <ul>
              <li>
                <a href={"help.html"} aria-current={"page"}>{"Help and contact"}</a>
              </li>
              <li>
                <a href={"shipping.html"}>{"Shipping"}</a>
              </li>
              <li>
                <a href={"returns.html"}>{"Returns"}</a>
              </li>
              <li>
                <a href={"privacy.html"}>{"Privacy"}</a>
              </li>
              <li>
                <a href={"terms.html"}>{"Terms"}</a>
              </li>
            </ul>
{"\n  "}
          </nav>
{"\n  "}
          <article className={"prose"}>
{"\n    "}
            <section className={"write"} id={"write"} aria-labelledby={"write-t"}>
{"\n      "}
              <h2 id={"write-t"}>{"Write to us"}</h2>
{"\n      "}
              <p>
{"Pick one and your email opens, ready to write. Or use "}
                <a href={"mailto:hello@laalihills.com"}>{"hello@laalihills.com"}</a>
{"."}
              </p>
{"\n      "}
              <ul className={"write__to"}>
{"\n        "}
                <li>
                  <a href={"mailto:hello@laalihills.com?subject=Help%20me%20choose"}>
                    <svg aria-hidden={"true"}>
                      <use href={"#lh-coffee"}></use>
                    </svg>
                    <span>
                      <b>{"Help me choose"}</b>
{"For you, or for someone else"}
                    </span>
                  </a>
                </li>
{"\n        "}
                <li>
                  <a href={"mailto:hello@laalihills.com?subject=My%20order"}>
                    <svg aria-hidden={"true"}>
                      <use href={"#lh-bag"}></use>
                    </svg>
                    <span>
                      <b>{"About my order"}</b>
{"Have your order number ready"}
                    </span>
                  </a>
                </li>
{"\n        "}
                <li>
                  <a href={"mailto:hello@laalihills.com?subject=Corporate%20gifts"}>
                    <svg aria-hidden={"true"}>
                      <use href={"#lh-gift"}></use>
                    </svg>
                    <span>
                      <b>{"Companies and hotels"}</b>
{"Ask for a quote"}
                    </span>
                  </a>
                </li>
{"\n      "}
              </ul>
{"\n    "}
            </section>
{"\n    "}
            <section className={"faq"} id={"coffee"} aria-labelledby={"coffee-t"}>
{"\n      "}
              <h2 id={"coffee-t"}>
                <img src={"assets/spot/jhakri.webp?v=14"} alt={""} width={"64"} height={"64"} loading={"lazy"} />
{"Coffee"}
              </h2>
{"\n      "}
              <details>
                <summary>{"Which coffee is which?"}</summary>
                <p>
{"Jhakri is the dark roast, Maruni the medium and Muuiya the light. All three are Arabica from Gulmi and Syangja, grown between 1,300 and 1,450 metres. "}
                  <a href={"index.html#coffee"}>{"See the coffee"}</a>
                </p>
              </details>
{"\n      "}
              <details>
                <summary>{"Do I need a grinder?"}</summary>
                <p>{"For the pouches, yes. They hold 250 g of whole beans. If you do not have a grinder, choose the Muuiya drip bags: ten measured bags, and all you add is hot water."}</p>
              </details>
{"\n    "}
            </section>
{"\n    "}
            <section className={"faq"} id={"tea"} aria-labelledby={"tea-t"}>
{"\n      "}
              <h2 id={"tea-t"}>
                <img src={"assets/spot/raani.webp?v=14"} alt={""} width={"64"} height={"64"} loading={"lazy"} />
{"Tea"}
              </h2>
{"\n      "}
              <details>
                <summary>{"Which tea is which?"}</summary>
                <p>
{"Raani is black, Ani is white, Kala is oolong and Vaidya is herbal. They come from Ilam, Dhankuta and Panchthar, between 1,500 and 1,850 metres. "}
                  <a href={"index.html#tea"}>{"See the tea"}</a>
                </p>
              </details>
{"\n      "}
              <details>
                <summary>{"What is first flush?"}</summary>
                <p>{"The first picking of the year, in spring, when the leaves are young."}</p>
              </details>
{"\n    "}
            </section>
{"\n    "}
            <section className={"faq"} id={"gifts"} aria-labelledby={"gifts-t"}>
{"\n      "}
              <h2 id={"gifts-t"}>
                <img src={"assets/spot/muuiya.webp?v=14"} alt={""} width={"64"} height={"64"} loading={"lazy"} />
{"Gifts"}
              </h2>
{"\n      "}
              <details>
                <summary>{"Can I choose what goes inside?"}</summary>
                <p>
{"In the hero and classic gift sets, yes. You choose one of the seven to go in with the tin. The coffee box, the tea box and the tasting set come already filled. "}
                  <a href={"index.html#gifts"}>{"See the gifts"}</a>
                </p>
              </details>
{"\n      "}
              <details>
                <summary>{"Can I add a note?"}</summary>
                <p>{"Yes. At checkout, tick “It is a gift” and write your words. They go on a card inside the parcel."}</p>
              </details>
{"\n      "}
              <details>
                <summary>{"Can you send it straight to them?"}</summary>
                <p>{"Yes. At checkout, put in their name, phone number and address."}</p>
              </details>
{"\n      "}
              <details>
                <summary>{"Do you make gifts for companies and hotels?"}</summary>
                <p>
{"Yes. "}
                  <a href={"mailto:hello@laalihills.com?subject=Corporate%20gifts"}>{"Write to us"}</a>
{" and we will send you a quote."}
                </p>
              </details>
{"\n    "}
            </section>
{"\n    "}
            <section className={"faq"} id={"orders"} aria-labelledby={"orders-t"}>
{"\n      "}
              <h2 id={"orders-t"}>
                <img src={"assets/spot/vaidya.webp?v=14"} alt={""} width={"64"} height={"64"} loading={"lazy"} />
{"Orders and delivery"}
              </h2>
{"\n      "}
              <details>
                <summary>{"Do I need an account?"}</summary>
                <p>{"No. You tell us where to send it, then you pay. There is nothing to sign up for."}</p>
              </details>
{"\n      "}
              <details>
                <summary>{"How do I pay?"}</summary>
                <p>{"With eSewa or Khalti."}</p>
              </details>
{"\n      "}
              <details>
                <summary>{"What does delivery cost?"}</summary>
                <p>{"There is one charge for the Kathmandu Valley and one for the rest of Nepal. You see it at checkout, before you pay."}</p>
              </details>
{"\n      "}
              <details>
                <summary>{"When will it arrive?"}</summary>
                <p>
{"We pack orders within two working days of payment. After that it takes one to three working days in the Kathmandu Valley, and three to seven in the rest of Nepal. "}
                  <a href={"shipping.html"}>{"More about shipping"}</a>
                </p>
              </details>
{"\n      "}
              <details>
                <summary>{"Do you deliver outside Nepal?"}</summary>
                <p>{"Write to us before you order. We will tell you whether we can send it and what it costs."}</p>
              </details>
{"\n      "}
              <details>
                <summary>{"Something is wrong with my order. What do I do?"}</summary>
                <p>
{"Write to us within seven days of delivery with your order number and a photo. We will replace it or refund you, whichever you prefer. "}
                  <a href={"returns.html"}>{"More about returns"}</a>
                </p>
              </details>
{"\n      "}
              <details>
                <summary>{"Can I cancel?"}</summary>
                <p>{"Write to us as soon as you can. If the order has not left us yet, we cancel it and refund you in full."}</p>
              </details>
{"\n    "}
            </section>
{"\n    "}
            <section className={"faq"} id={"the-seven"} aria-labelledby={"the-seven-t"}>
{"\n      "}
              <h2 id={"the-seven-t"}>
                <img src={"assets/spot/maruni.webp?v=14"} alt={""} width={"64"} height={"64"} loading={"lazy"} />
{"The Seven"}
              </h2>
{"\n      "}
              <details>
                <summary>{"Who are The Seven?"}</summary>
                <p>
{"Seven characters drawn from life in the hills: Jhakri, Maruni, Muuiya, Raani, Ani, Kala and Vaidya. Each one gives a name to one coffee or tea. "}
                  <a href={"index.html#named-for-you"}>{"Meet The Seven"}</a>
                </p>
              </details>
{"\n      "}
              <details>
                <summary>{"Are they real people?"}</summary>
                <p>{"No, they are drawn characters. The hills and the districts are real, and the place is on every pack."}</p>
              </details>
{"\n    "}
            </section>
{"\n  "}
          </article>
{"\n"}
        </div>
{"\n"}
      </main>

    </>
  );
}
