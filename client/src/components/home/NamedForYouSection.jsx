export default function NamedForYouSection() {
  return (
    <section className="who3" aria-labelledby="who-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="label reveal">Where it goes</p>
          <div>
            <h2 id="who-title" className="display reveal">
              {"For the desk, "}
              <span className="keep">the journey and the table.</span>
            </h2>
          </div>
        </div>
        <ul className="who3__row">
          <li className="reveal">
            <a href="#coffee">
              <span className="who3__pic par">
                <img
                  src="/assets/img/who_work.webp?v=24"
                  srcSet={
                    "/assets/img/who_work_s.webp?v=24 1000w, /assets/img/who_work.webp?v=24 1600w"
                  }
                  sizes={
                    "(max-width: 599px) 80vw, (max-width: 1023px) 31vw, 31vw"
                  }
                  alt={
                    "An architect laughs quietly over a red cup, looking out of the window; a pouch of Jhakri stands beside the model on the desk"
                  }
                  width="1600"
                  height="2000"
                  loading="lazy"
                />
              </span>
              <span className="label">At work</span>
              <span className="who3__line">
                Something steady beside the screen.
              </span>
            </a>
          </li>
          <li className="reveal" style={{ "--i": "1" }}>
            <a href="#tea">
              <span className="who3__pic par">
                <img
                  src="/assets/img/who_journey.webp?v=21"
                  srcSet={
                    "/assets/img/who_journey_s.webp?v=21 1000w, /assets/img/who_journey.webp?v=21 1600w"
                  }
                  sizes={
                    "(max-width: 599px) 80vw, (max-width: 1023px) 31vw, 31vw"
                  }
                  alt={
                    "Two hands tuck a tube of Raani tea into a leather travel bag, beside a folded shawl and a map"
                  }
                  width="1600"
                  height="2000"
                  loading="lazy"
                />
              </span>
              <span className="label">On the journey</span>
              <span className="who3__line">
                A piece of the hills to carry home.
              </span>
            </a>
          </li>
          <li className="reveal" style={{ "--i": "2" }}>
            <a href="#gifts">
              <span className="who3__pic par">
                <img
                  src="/assets/img/who_table.webp?v=22"
                  srcSet={
                    "/assets/img/who_table_s.webp?v=22 1000w, /assets/img/who_table.webp?v=22 1600w"
                  }
                  sizes={
                    "(max-width: 599px) 80vw, (max-width: 1023px) 31vw, 31vw"
                  }
                  alt={
                    "A grandmother in a green silk sari holds a red Laali Hills gift box to her chest and laughs"
                  }
                  width="1600"
                  height="2000"
                  loading="lazy"
                />
              </span>
              <span className="label">At the table</span>
              <span className="who3__line">
                A gift that is chosen, not grabbed.
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
