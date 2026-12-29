import { Link } from "react-router-dom";

import { Icon } from "../ui/Icon.jsx";

export default function StoryClosing() {
  return (
    <section className="closing" aria-labelledby="s-close">
      <div className="wrap">
        <img className="closing__mark reveal" src="/assets/logo/bloom_red.svg" alt="" width="88" height="88" loading="lazy" />
        <p className="label reveal">The range</p>
        <h2 id="s-close" className="display reveal">From the hills, to you.</h2>
        <div className="ctas reveal">
          <Link className="btn" to="/#shop">
            <Icon name="coffee" />
    Shop coffee and tea
          </Link>
          <Link className="btn btn--line" to="/#gifts">
            <Icon name="gift" />
    Find a gift
          </Link>
        </div>
      </div>
      <img className="closing__near closing__near--coffee" src="/assets/img/fore_coffee.webp?v=14" alt="" width="964" height="1044" loading="lazy" />
      <img className="closing__near closing__near--tea" src="/assets/img/fore_tea.webp?v=14" alt="" width="856" height="1328" loading="lazy" />
    </section>
  );
}
