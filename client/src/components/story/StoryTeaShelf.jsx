import { Link } from "react-router-dom";

import { Icon } from "../ui/Icon.jsx";

export default function StoryTeaShelf() {
  return (
    <section className="shelf shelf--tea way" aria-labelledby="s-beans">
      <div className="shelf__side band band--soil">
        <div className="shelf__stick">
          <p className="label reveal">
            <Icon name="coffee" />
    The way down · Coffee
          </p>
          <h2 id="s-beans" className="h1 reveal">Then west, to the coffee of the mid-hills.</h2>
          <p className="reveal">All three coffees are arabica from Gulmi and Syangja, grown between 1,300 and 1,450 metres and picked red by hand.</p>
          <Link className="btn btn--paper reveal" to="/#coffee">Shop the coffees</Link>
          <p className="meter" aria-hidden="true">
            <output>1,450</output>
            <span>metres</span>
          </p>
        </div>
      </div>
      <div className="shelf__goods">
        <figure className="way__pic par par--still">
          <img src="/assets/img/story_cherries.webp?v=24" srcSet="/assets/img/story_cherries_s.webp?v=24 1000w, /assets/img/story_cherries.webp?v=24 2200w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 89vw, 49vw" alt="A coffee grower in plum velvet and green glass beads holds one ripe red cherry up to the morning light" width="2200" height="1467" loading="lazy" />
        </figure>
        <ol>
          <li className="stop" data-alt="1,450">
            <img src="/assets/spot/muuiya.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,450 m · Gulmi · Light roast</p>
            <h3>Muuiya</h3>
            <p>A hill-village word of love for a daughter. She holds out laligurans, bright as a morning in bloom.</p>
            <Link to="/#coffee">Shop Muuiya</Link>
          </li>
          <li className="stop" data-alt="1,350">
            <img src="/assets/spot/jhakri.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,350 m · Gulmi · Dark roast</p>
            <h3>Jhakri</h3>
            <p>The shaman who keeps the old rhythms. His drum sets the pace of the night, and his coffee is the deepest of the three.</p>
            <Link to="/#coffee">Shop Jhakri</Link>
          </li>
          <li className="stop" data-alt="1,300">
            <img src="/assets/spot/maruni.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,300 m · Syangja · Medium roast</p>
            <h3>Maruni</h3>
            <p>The dancer of the hill festivals, mid-spin, oil lamps at his feet. Round and warm, like a festival evening.</p>
            <Link to="/#coffee">Shop Maruni</Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
