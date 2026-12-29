import { Link } from "react-router-dom";

export default function StoryHero() {
  return (
    <header className="say say--page wrap">
      <p className="label reveal">Our story</p>
      <h1 className="say__line reveal">Nothing lost on the way down.</h1>
      <p className="say__text reveal">This is a story about hills, and about the people who work them, most of them women. What they choose at the top is what reaches you.</p>
      <div className="ctas s-top reveal">
        <Link className="btn" to="/#named-for-you">Choose yours</Link>
        <Link className="btn btn--line" to="/#strip">Meet The Seven</Link>
      </div>
    </header>
    <div className="s-hero__img par">
      <img src="/assets/img/v3_mist.webp?v=17" srcSet="/assets/img/v3_mist_s.webp?v=17 1500w, /assets/img/v3_mist.webp?v=17 2880w" sizes="(max-width: 599px) 120vw, (max-width: 1023px) 150vw, 150vw" alt="Tea terraces roll away in morning mist toward a line of snow peaks" width="2880" height="1234" fetchPriority="high" />
    </div>
  );
}
