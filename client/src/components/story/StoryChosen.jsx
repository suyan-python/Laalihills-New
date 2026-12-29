import { Link } from "react-router-dom";

export default function StoryChosen() {
  return (
    <section className="wrap s-sec" aria-labelledby="s-chosen">
      <div className="sec-head">
        <p className="label reveal">Chosen with care</p>
        <div>
          <h2 id="s-chosen" className="display reveal">A short range, on purpose.</h2>
          <p className="lead reveal">Seven lots, not seventy. Each one is tasted before it earns a name and a face.</p>
        </div>
      </div>
      <div className="album">
        <figure className="reveal">
          <div className="par par--still">
            <img src="/assets/img/story_cupping.webp?v=13" srcSet="/assets/img/story_cupping_s.webp?v=13 1000w, /assets/img/story_cupping.webp?v=13 2200w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 101vw, 55vw" alt="A woman breathes in the aroma from a cupping spoon over a row of white bowls, eyes closed" width="1600" height="1066" loading="lazy" />
          </div>
          <figcaption>Tasted first. Every lot is cupped before it is chosen.</figcaption>
        </figure>
        <figure className="reveal">
          <div className="par">
            <img src="/assets/img/story_rolling.webp?v=18" srcSet="/assets/img/story_rolling_s.webp?v=18 1000w, /assets/img/story_rolling.webp?v=18 2200w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 101vw, 39vw" alt="Two pairs of hands roll fresh tea leaf on a round bamboo tray, a small heap of rolled tea pearls beside them" width="2200" height="1467" loading="lazy" />
          </div>
          <figcaption>Rolled by hand, from fresh leaf to tight pearls.</figcaption>
        </figure>
        <figure className="reveal">
          <div className="par">
            <img src="/assets/img/story_drying.webp?v=18" srcSet="/assets/img/story_drying_s.webp?v=18 1000w, /assets/img/story_drying.webp?v=18 2200w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 101vw, 55vw" alt="Hands lift and turn pale parchment coffee on a drying bed in the sun, green terraced hills behind" width="2200" height="1467" loading="lazy" />
          </div>
          <figcaption>Dried in the hill air, turned by hand.</figcaption>
        </figure>
      </div>
      <div className="ctas s-go reveal">
        <Link className="btn" to="/#named-for-you">See all seven</Link>
      </div>
    </section>
  );
}
