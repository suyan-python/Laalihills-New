import { Link } from "react-router-dom";

export default function TeaserSection() {
  return (
    <section className="teaser" aria-labelledby="story-title">
      <div className="teaser__img par">
        <img
          src="/assets/img/v3_mist.webp?v=17"
          srcSet={
            "/assets/img/v3_mist_s.webp?v=17 1500w, /assets/img/v3_mist.webp?v=17 2880w"
          }
          sizes={
            "(max-width: 599px) 120vw, (max-width: 1023px) 150vw, 150vw"
          }
          alt={
            "Tea terraces roll away in morning mist toward a line of snow peaks"
          }
          width="2880"
          height="1234"
          loading="lazy"
        />
      </div>
      <div className="foot__lining" aria-hidden="true"></div>
      <div className="teaser__panel">
        <p className="label reveal">Our story</p>
        <h2 id="story-title" className="h1 reveal">
          Nothing lost on the way down.
        </h2>
        <p className="reveal">
          {
            "Most hill coffee and tea loses its name before it reaches a cup. Ours arrives with the place, the people and the women who gathered it."
          }
        </p>
        <Link className="btn reveal" to="/our-story">
          Read our story
        </Link>
      </div>
    </section>
  );
}
