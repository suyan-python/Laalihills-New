import { Link } from "react-router-dom";

export default function GiftFinderSection() {
  return (
    <section
      id="makers"
      className="her5 lav"
      aria-labelledby="her-title"
    >
      <div className="wrap her5__in">
        <div className="her5__media">
          <figure className="her5__pic par">
            <img
              src="/assets/img/maker_three.webp?v=26"
              srcSet={
                "/assets/img/maker_three_s.webp?v=26 1000w, /assets/img/maker_three.webp?v=26 1632w"
              }
              sizes={
                "(max-width: 599px) 80vw, (max-width: 1023px) 40vw, 39vw"
              }
              alt={
                "A tea grower with a red rhododendron in her hair, eyes closed, smiles as she breathes in the scent of one fresh shoot"
              }
              width="1632"
              height="2040"
              loading="lazy"
            />
          </figure>
        </div>
        <div className="her5__words">
          <p className="label reveal">The makers</p>
          <h2 id="her-title" className="reveal">
            Through their hands. Mostly hers.
          </h2>
          <p className="lead reveal">
            {
              "Most of the picking, rolling and sorting in these hills is done by women. They take only what is ripe, a basket at a time. What reaches you is the best of it."
            }
          </p>
          <Link className="btn reveal" to="/our-story#her">
            Meet the makers
          </Link>
        </div>
      </div>
    </section>
  );
}
