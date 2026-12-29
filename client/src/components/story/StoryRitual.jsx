import { Link } from "react-router-dom";

export default function StoryRitual() {
  return (
    <section className="ritual" aria-labelledby="ritual-title">
      <div className="ritual__img par">
        <img src="/assets/img/pause_pour.webp?v=17" srcSet="/assets/img/pause_pour_s.webp?v=17 1500w, /assets/img/pause_pour.webp?v=17 2400w" sizes="(max-width: 599px) 120vw, (max-width: 1023px) 114vw, 114vw" alt="A hand with green glass bangles pours coffee from a small brass pot into a red carved cup on a slate ledge, in morning light" width="2400" height="1350" loading="lazy" />
      </div>
      <div className="wrap ritual__in">
        <p className="label reveal">The pause</p>
        <h2 id="ritual-title" className="h1 reveal">Three breaths before the first sip.</h2>
        <p className="lead reveal">Pour slowly. The hill is in no hurry.</p>
        <ol className="ritual__steps">
          <li className="reveal" style={{ "--i": "0" }}>
            <h3>Warm the cup.</h3>
            <p>Hold it in both hands. Let the morning wait.</p>
          </li>
          <li className="reveal" style={{ "--i": "1" }}>
            <h3>Pour, and watch.</h3>
            <p>Steam rises the way mist leaves the terraces.</p>
          </li>
          <li className="reveal" style={{ "--i": "2" }}>
            <h3>Drink while it is quiet.</h3>
            <p>
    {"The hill is in the cup. "}
              <span className="keep">There is nowhere else to be.</span>
            </p>
          </li>
        </ol>
        <Link className="btn ritual__go reveal" to="/#shop">Choose your cup</Link>
      </div>
    </section>
  );
}
