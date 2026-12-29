import { Link } from "react-router-dom";

import { Icon } from "../ui/Icon.jsx";

export default function ClosingSection() {
  return (
    <section className="closing" aria-labelledby="s-close">
      <div className="wrap">
        <img
          className="closing__mark reveal"
          src="/assets/logo/bloom_red.svg"
          alt=""
          width="88"
          height="88"
          loading="lazy"
        />
        <p className="label reveal">Write to us</p>
        <h2 id="s-close" className="display reveal">
          From the hills, to you.
        </h2>
        <p className="lead reveal">
          Tell us who it is for. We will help you choose.
        </p>
        <div className="ctas reveal">
          <a className="btn" href="mailto:hello@laalihills.com">
            hello@laalihills.com
          </a>
          <a
            className="btn btn--line"
            href="mailto:hello@laalihills.com?subject=Corporate%20gifts"
          >
            <Icon name="gift" />
            Corporate gifts
          </a>
        </div>
        <p className="closing__more reveal">
          <Link to="/help">Common questions</Link>
        </p>
      </div>
      <img
        className="closing__near closing__near--coffee"
        src="/assets/img/fore_coffee.webp?v=14"
        alt=""
        width="964"
        height="1044"
        loading="lazy"
      />
      <img
        className="closing__near closing__near--tea"
        src="/assets/img/fore_tea.webp?v=14"
        alt=""
        width="856"
        height="1328"
        loading="lazy"
      />
    </section>
  );
}
