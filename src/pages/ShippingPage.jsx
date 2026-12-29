
export default function ShippingPage() {
  return (
    <>
      <main id={"main"} className={"page"}>
{"\n"}
        <header className={"wrap page-head"}>
{"\n  "}
          <p className={"label"}>{"Help"}</p>
{"\n  "}
          <h1 className={"display"}>{"Shipping"}</h1>
{"\n  "}
          <p className={"lead"}>{"How your order leaves the hills and reaches your door."}</p>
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
                <a href={"shipping.html"} aria-current={"page"}>{"Shipping"}</a>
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
            <figure className={"prose__pic par"}>
              <img src={"assets/img/ship_open.webp?v=16"} alt={"A woman lifts a red Laali Hills gift box out of its kraft mailer at her kitchen counter, tissue paper inside"} width={"2000"} height={"1125"} loading={"lazy"} />
            </figure>
{"\n\n    "}
            <h2>{"Where we deliver"}</h2>
{"\n    "}
            <p>
{"We deliver across Nepal. For an address outside Nepal, write to "}
              <a href={"mailto:hello@laalihills.com"}>{"hello@laalihills.com"}</a>
{" before you order and we will tell you whether we can send it, how long it takes and what it costs."}
            </p>
{"\n    "}
            <h2>{"When it arrives"}</h2>
{"\n    "}
{"\n    "}
            <ul>
{"\n      "}
              <li>{"We pack orders within two working days of payment."}</li>
{"\n      "}
              <li>{"Kathmandu Valley: one to three working days after it leaves us."}</li>
{"\n      "}
              <li>{"The rest of Nepal: three to seven working days after it leaves us."}</li>
{"\n    "}
            </ul>
{"\n    "}
            <p>{"Festivals, strikes and weather on hill roads can add days. If your order is late, write to us with your order number and we will find it."}</p>
{"\n    "}
            <h2>{"What delivery costs"}</h2>
{"\n    "}
            <p>{"There is one charge for the Kathmandu Valley and one for the rest of Nepal. You see it at checkout, before you pay."}</p>
{"\n    "}
            <h2>{"How it is packed"}</h2>
{"\n    "}
            <p>{"Orders travel in a mailer closed with printed tape. Gift boxes close with the seal, and you can add a message card at checkout."}</p>
{"\n    "}
            <h2>{"Gifts sent to someone else"}</h2>
{"\n    "}
            <p>{"Enter the address of the person receiving the gift at checkout."}</p>
{"\n    "}
            <h2>{"If something goes wrong"}</h2>
{"\n    "}
            <p>
{"If a parcel arrives damaged or does not arrive, see "}
              <a href={"returns.html"}>{"Returns"}</a>
{" or write to "}
              <a href={"mailto:hello@laalihills.com"}>{"hello@laalihills.com"}</a>
{"."}
            </p>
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
