import { Link } from "react-router-dom";

export default function StoryGift() {
  return (
    <section className="wrap s-sec" aria-labelledby="s-gift">
      <div className="sec-head">
        <p className="label reveal">How it arrives</p>
        <div>
          <h2 id="s-gift" className="display reveal">It arrives like a gift.</h2>
          <p className="lead reveal">Because it is one, even when it is for you.</p>
        </div>
      </div>
      <ol className="unbox">
        <li className="reveal" style={{ "--i": "0" }}>
          <div className="par">
            <img src="/assets/img/unbox_mailer.webp?v=22" srcSet="/assets/img/unbox_mailer_s.webp?v=22 1000w, /assets/img/unbox_mailer.webp?v=22 1600w" sizes="(max-width: 599px) 78vw, (max-width: 1023px) 77vw, 23vw" alt="A woman at her front door hugs a kraft parcel, closed with a printed Laali Hills band, to her cheek" width="1000" height="1000" loading="lazy" />
          </div>
          <h3>Sealed like a letter</h3>
          <p>A mailer closed with printed tape, the name between two blooms.</p>
        </li>
        <li className="reveal" style={{ "--i": "1" }}>
          <div className="par">
            <img src="/assets/img/unbox_sticker.webp?v=22" srcSet="/assets/img/unbox_sticker_s.webp?v=22 1000w, /assets/img/unbox_sticker.webp?v=22 1600w" sizes="(max-width: 599px) 78vw, (max-width: 1023px) 77vw, 23vw" alt="Hands press a round paper seal onto the edge of a red gift box, the hills and the seven on its lid" width="1000" height="1000" loading="lazy" />
          </div>
          <h3>Closed with the seal</h3>
          <p>Every gift box shuts under the seal.</p>
        </li>
        <li className="reveal" style={{ "--i": "2" }}>
          <div className="par">
            <img src="/assets/img/unbox_tin.webp?v=13" srcSet="/assets/img/unbox_tin_s.webp?v=13 1000w, /assets/img/unbox_tin.webp?v=13 1600w" sizes="(max-width: 599px) 78vw, (max-width: 1023px) 77vw, 23vw" alt="A round tea tin, the seal in silver on ink, on handwoven dhaka cloth with a bamboo scoop and a laligurans blossom" width="1000" height="1000" loading="lazy" />
          </div>
          <h3>Made to be kept</h3>
          <p>A tin worth keeping on the shelf, long after the tea is gone.</p>
        </li>
        <li className="reveal" style={{ "--i": "3" }}>
          <div className="par">
            <img src="/assets/img/unbox_card.webp?v=13" srcSet="/assets/img/unbox_card_s.webp?v=13 1000w, /assets/img/unbox_card.webp?v=13 1600w" sizes="(max-width: 599px) 78vw, (max-width: 1023px) 78vw, 23vw" alt="A hand about to write on a card that reads From the hills, to you, beside a red cup of chiya and a sprig of laligurans" width="1000" height="1000" loading="lazy" />
          </div>
          <h3>A card, in your words</h3>
          <p>“From the hills, to you” on the front. The rest is yours to say.</p>
        </li>
      </ol>
      <div className="ctas s-go reveal">
        <Link className="btn" to="/#gifts">Send a gift</Link>
        <Link className="btn btn--line" to="/#corporate">Gifts for a team</Link>
      </div>
    </section>
  );
}
