export default function ScanSection() {
  return (
    <section
      id="corporate"
      className="corp band band--ink"
      aria-labelledby="corp-title"
    >
      <div className="wrap">
        <div className="corp__head">
          <div>
            <p className="label reveal">Corporate</p>
            <h2 id="corp-title" className="h1 reveal">
              A gift your people will remember being given.
            </h2>
          </div>
          <div className="corp__lead">
            <p className="lead reveal">
              {
                "For teams, clients and guests. Something chosen, and named down to the hill."
              }
            </p>
            <a
              className="btn btn--paper reveal"
              href="mailto:hello@laalihills.com?subject=Corporate%20gifts"
            >
              Ask for a corporate quote
            </a>
          </div>
        </div>
        <div className="corp__two">
          <article className="corp__card reveal">
            <figure className="par">
              <img
                src="/assets/img/giftbox.webp?v=22"
                srcSet={
                  "/assets/img/giftbox_s.webp?v=22 1000w, /assets/img/giftbox.webp?v=22 2048w"
                }
                sizes={
                  "(max-width: 599px) 80vw, (max-width: 1023px) 58vw, 56vw"
                }
                alt={
                  "In a bright office a founder puts a red Laali Hills gift box into the hands of a colleague, who laughs with a hand on his heart"
                }
                width="2560"
                height="1440"
                loading="lazy"
              />
            </figure>
            <p className="label">For teams and clients</p>
            <h3>Corporate gift box</h3>
            <p>
              {
                "A box for each person on your list, closed with the seal, with room for your own words."
              }
            </p>
          </article>
          <article className="corp__card reveal" style={{ "--i": "1" }}>
            <figure className="par">
              <img
                src="/assets/img/hotel.webp?v=36"
                srcSet={
                  "/assets/img/hotel_s.webp?v=36 1000w, /assets/img/hotel.webp?v=36 2400w"
                }
                sizes={
                  "(max-width: 599px) 80vw, (max-width: 1023px) 58vw, 56vw"
                }
                alt={
                  "A breakfast tray at first light in the hills: a black Laali Hills tin, a handwritten card that reads Raani, Ilam, 1,700 m, and a steaming red cup, with a snow peak far behind"
                }
                width="2400"
                height="1600"
                loading="lazy"
              />
            </figure>
            <p className="label">For hotels and guests</p>
            <h3>Hotel programme</h3>
            <p>
              {
                "Good morning, from 1,700 metres. A tin on the breakfast tray, and a card that names the tea and where it grew."
              }
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
