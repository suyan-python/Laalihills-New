
export default function ReturnsPage() {
  return (
    <>
      <main id={"main"} className={"page"}>
{"\n"}
        <header className={"wrap page-head"}>
{"\n  "}
          <p className={"label"}>{"Help"}</p>
{"\n  "}
          <h1 className={"display"}>{"Returns"}</h1>
{"\n  "}
          <p className={"lead"}>{"If your order is not right, we will put it right."}</p>
{"\n"}
        </header>
{"\n"}
        <div className={"wrap legal"}>
{"\n  "}
          <nav className={"legal__nav"} aria-label={"Policies"}>
{"\n    "}
            <ul>
              <li>
                <a href={"help.html"}>{"Help and contact"}</a>
              </li>
              <li>
                <a href={"shipping.html"}>{"Shipping"}</a>
              </li>
              <li>
                <a href={"returns.html"} aria-current={"page"}>{"Returns"}</a>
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
            <figure className={"prose__pic par"}>
              <img src={"assets/img/giftset.webp?v=16"} alt={"An open red gift box with a tea tin and a pouch of Muuiya, seen from above, its plain red lid beside it"} width={"2000"} height={"2000"} loading={"lazy"} />
            </figure>
{"\n\n    "}
            <h2>{"Damaged, wrong or missing"}</h2>
{"\n    "}
{"\n    "}
            <p>
{"Write to "}
              <a href={"mailto:hello@laalihills.com"}>{"hello@laalihills.com"}</a>
{" within seven days of delivery with your order number and a photo. We will send a replacement or refund you, whichever you prefer."}
            </p>
{"\n    "}
            <h2>{"Changed your mind"}</h2>
{"\n    "}
{"\n    "}
            <p>{"Coffee and tea are food, so we can only take back packs that are unopened and still sealed. Write to us within seven days of delivery and we will tell you where to send them. The cost of sending them back is yours."}</p>
{"\n    "}
            <p>{"We cannot take back opened packs, or gift sets that have been opened."}</p>
{"\n    "}
            <h2>{"Refunds"}</h2>
{"\n    "}
{"\n    "}
            <p>{"Refunds go back to the eSewa or Khalti account you paid with, usually within seven working days of our agreeing the refund."}</p>
{"\n    "}
            <h2>{"Cancelling an order"}</h2>
{"\n    "}
            <p>{"Write to us as soon as you can. If the order has not left us yet, we cancel it and refund you in full."}</p>
{"\n    "}
            <h2>{"If the gift was for you"}</h2>
{"\n    "}
            <p>{"If you received a Laali Hills gift and something is wrong with it, write to us too. We will sort it out without troubling the person who sent it."}</p>
{"\n    "}
            <p className={"note"} style={{ marginTop: "56px" }}>{"Last updated 27 November 2026."}</p>
{"\n  "}
          </article>
{"\n"}
        </div>
{"\n"}
      </main>

    </>
  );
}
