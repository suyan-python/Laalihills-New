import { Link } from "react-router-dom";

import { Icon } from "../ui/Icon.jsx";

export default function StoryCoffeeShelf() {
  return (
    <section className="shelf shelf--coffee way" aria-labelledby="s-leaves">
      <div className="shelf__side band band--green">
        <div className="shelf__stick">
          <p className="label reveal">
            <Icon name="tea" />
    The way down · Tea
          </p>
          <h2 id="s-leaves" className="h1 reveal">It starts at 1,850 metres, in the eastern hills.</h2>
          <p className="reveal">All four teas come from Ilam, Dhankuta and Panchthar, grown between 1,500 and 1,850 metres and picked by hand. Follow them down, highest first.</p>
          <Link className="btn btn--paper reveal" to="/#tea">Shop the teas</Link>
          <p className="meter" aria-hidden="true">
            <output>1,850</output>
            <span>metres</span>
          </p>
        </div>
      </div>
      <div className="shelf__goods">
        <figure className="way__pic par">
          <img src="/assets/img/v3_leaves.webp?v=22" srcSet="/assets/img/v3_leaves_s.webp?v=22 1000w, /assets/img/v3_leaves.webp?v=22 1600w" sizes="(max-width: 599px) 80vw, (max-width: 1023px) 101vw, 56vw" alt="Golden tea pours from a glass pot into a red carved cup on a window sill, green tea hills behind" width="1600" height="2133" loading="lazy" />
        </figure>
        <ol>
          <li className="stop" data-alt="1,850">
            <img src="/assets/spot/ani.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,850 m · Ilam · White tea</p>
            <h3>Ani</h3>
            <p>A nun at rest with her tea and her prayer beads. Quiet and clear, picked in spring.</p>
            <Link to="/#tea">Shop Ani</Link>
          </li>
          <li className="stop" data-alt="1,700">
            <img src="/assets/spot/raani.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,700 m · Ilam · Black tea</p>
            <h3>Raani</h3>
            <p>Dark green sari, woven shawl, hibiscus in her hair. Proud and steady, like a first-flush Ilam black.</p>
            <Link to="/#tea">Shop Raani</Link>
          </li>
          <li className="stop" data-alt="1,650">
            <img src="/assets/spot/kala.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,650 m · Dhankuta · Oolong</p>
            <h3>Kala</h3>
            <p>She rolls leaves by hand on a bamboo tray, from fresh leaf to tight pearls. Craft you can taste.</p>
            <Link to="/#tea">Shop Kala</Link>
          </li>
          <li className="stop" data-alt="1,500">
            <img src="/assets/spot/vaidya.webp?v=13" alt="" width="320" height="320" loading="lazy" />
            <p className="label">1,500 m · Panchthar · Herbal</p>
            <h3>Vaidya</h3>
            <p>The herbal healer, his basket full of leaves, berries and chamomile. Calm and kind, from the forest edge.</p>
            <Link to="/#tea">Shop Vaidya</Link>
          </li>
        </ol>
      </div>
    </section>
  );
}
