
export default function PrivacyPage() {
  return (
    <>
      <main id={"main"} className={"page"}>
{"\n"}
        <header className={"wrap page-head"}>
{"\n  "}
          <p className={"label"}>{"Help"}</p>
{"\n  "}
          <h1 className={"display"}>{"Privacy"}</h1>
{"\n  "}
          <p className={"lead"}>{"We collect what we need to send your order, and nothing more."}</p>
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
                <a href={"returns.html"}>{"Returns"}</a>
              </li>
              <li>
                <a href={"privacy.html"} aria-current={"page"}>{"Privacy"}</a>
              </li>
              <li>
                <a href={"terms.html"}>{"Terms"}</a>
              </li>
            </ul>
{"\n  "}
          </nav>
{"\n  "}
          <article className={"prose"}>
{"\n\n    "}
            <h2>{"What we collect"}</h2>
{"\n    "}
            <ul>
{"\n      "}
              <li>{"When you order: your name, email, phone number, delivery address, what you ordered and any gift message."}</li>
{"\n      "}
              <li>{"When you write to us: your email address and what you tell us."}</li>
{"\n    "}
            </ul>
{"\n    "}
            <h2>{"What we do not collect"}</h2>
{"\n    "}
            <ul>
{"\n      "}
              <li>{"We never see your eSewa or Khalti login, PIN or balance. You pay on their pages. They tell us only that the payment went through, the amount and a reference number."}</li>
{"\n      "}
              <li>{"This site has no advertising trackers and sets no cookies of its own."}</li>
{"\n    "}
            </ul>
{"\n    "}
            <h2>{"What stays on your device"}</h2>
{"\n    "}
            <p>{"Your bag is kept in your own browser so it is still there when you come back. It is cleared when you pay, and you can clear it yourself by emptying the bag."}</p>
{"\n    "}
            <p>{"The typefaces on this site are loaded from Google Fonts, so Google receives your IP address when the page loads, as any website does."}</p>
{"\n    "}
            <h2>{"What we use it for"}</h2>
{"\n    "}
            <ul>
{"\n      "}
              <li>{"To pack and deliver your order, and to tell you about it."}</li>
{"\n      "}
              <li>{"To answer you when you write to us."}</li>
{"\n      "}
              <li>{"To keep the records that tax and accounting law require."}</li>
{"\n    "}
            </ul>
{"\n    "}
            <p>{"We do not send marketing email unless you ask for it."}</p>
{"\n    "}
            <h2>{"Who we share it with"}</h2>
{"\n    "}
            <ul>
{"\n      "}
              <li>{"The delivery company: your name, phone number and address."}</li>
{"\n      "}
              <li>{"The service that sends our order emails: your email address and the order."}</li>
{"\n      "}
              <li>{"eSewa or Khalti: the order amount and reference, so you can pay. Khalti also gets your name, email and phone number."}</li>
{"\n      "}
              <li>{"The authorities, where the law requires it."}</li>
{"\n    "}
            </ul>
{"\n    "}
            <p>{"We do not sell your details to anyone."}</p>
{"\n    "}
            <h2>{"How long we keep it"}</h2>
{"\n    "}
{"\n    "}
            <p>{"We keep order records for as long as tax and accounting law requires, then delete them. Messages are kept until the matter is closed."}</p>
{"\n    "}
            <h2>{"Your choices"}</h2>
{"\n    "}
            <p>
{"You can ask to see, correct or delete what we hold about you. Write to "}
              <a href={"mailto:hello@laalihills.com"}>{"hello@laalihills.com"}</a>
{"."}
            </p>
{"\n    "}
            <h2>{"Changes"}</h2>
{"\n    "}
            <p>{"If this policy changes, we update this page and the date below."}</p>
{"\n    "}
            <p className={"note"} style={{ marginTop: "56px" }}>{"Last updated 27 December 2026."}</p>
{"\n  "}
          </article>
{"\n"}
        </div>
{"\n"}
      </main>

    </>
  );
}
