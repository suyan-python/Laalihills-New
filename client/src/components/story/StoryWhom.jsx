import { Link } from "react-router-dom";

export default function StoryWhom() {
  return (
    <section className="whom" aria-labelledby="s-for">
      <div className="wrap">
        <div className="sec-head">
          <p className="label reveal">Who it is for</p>
          <div>
            <h2 id="s-for" className="display reveal">It finds its people.</h2>
          </div>
        </div>
        <ul className="aud aud--4">
          <li className="reveal" style={{ "--i": "0" }}>
            <figure className="aud__pic aud__pic--four">
              <img src="/assets/img/for_stops.webp?v=22" srcSet="/assets/img/for_stops_s.webp?v=22 1000w, /assets/img/for_stops.webp?v=22 1800w" sizes="(max-width: 599px) 45vw, (max-width: 1023px) 22vw, 10vw" alt="A couple under one wool blanket laugh together over red carved cups, sunrise on the snow peaks behind them" width="1800" height="1200" loading="lazy" />
              <img src="/assets/img/for_build.webp?v=22" alt="A ceramic artist laughs on the window sill of her studio, a red carved cup in her hand" width="1500" height="1000" loading="lazy" />
              <img src="/assets/img/who_work.webp?v=24" srcSet="/assets/img/who_work_s.webp?v=24 1000w, /assets/img/who_work.webp?v=24 1600w" sizes="(max-width: 599px) 45vw, (max-width: 1023px) 22vw, 10vw" alt="An architect laughs quietly over a red cup, looking out of the window; a pouch of Jhakri stands beside the model on the desk" width="1600" height="1986" loading="lazy" />
              <img src="/assets/img/v4_offer.webp?v=22" alt="A woman in a white shirt stands at an open door, eyes closed, a red carved cup just under her lips" width="1200" height="1500" loading="lazy" />
            </figure>
            <h3>For the one who drinks well every day</h3>
            <p>A hand-picked lot in your cup every morning, not saved for guests.</p>
          </li>
          <li className="reveal" style={{ "--i": "1" }}>
            <figure className="aud__pic par">
              <img src="/assets/img/for_gives.webp?v=22" srcSet="/assets/img/for_gives_s.webp?v=22 1000w, /assets/img/for_gives.webp?v=22 1800w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 50vw, 23vw" alt="Two old friends hug at the door of a house, a red Laali Hills gift box held out in one hand" width="1800" height="1200" loading="lazy" />
            </figure>
            <h3>For the one who gives</h3>
            <p>A gift that says you chose it, and says where it came from.</p>
          </li>
          <li className="reveal" style={{ "--i": "2" }}>
            <figure className="aud__pic par">
              <img src="/assets/img/for_notices.webp?v=25" srcSet="/assets/img/for_notices_s.webp?v=25 1000w, /assets/img/for_notices.webp?v=25 1450w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 50vw, 23vw" alt="A silver-haired professor, glasses pushed up, smiles as he reads a pouch of Jhakri coffee at a bright window" width="1450" height="966" loading="lazy" />
            </figure>
            <h3>For the one who notices</h3>
            <p>You read the back of the bag. We give you the facts, plainly.</p>
          </li>
          <li className="reveal" style={{ "--i": "3" }}>
            <figure className="aud__pic par">
              <img src="/assets/img/for_far.webp?v=22" srcSet="/assets/img/for_far_s.webp?v=22 1000w, /assets/img/for_far.webp?v=22 1800w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 50vw, 23vw" alt="A man on the phone laughs as he lifts a red Laali Hills gift box from its parcel, snow falling outside" width="1800" height="1200" loading="lazy" />
            </figure>
            <h3>For the one who is far away</h3>
            <p>Home, sent properly. Your hills at their best, at your door.</p>
          </li>
        </ul>
        <div className="ctas s-go reveal">
          <Link className="btn" to="/#named-for-you">Choose yours</Link>
        </div>
      </div>
    </section>
  );
}
