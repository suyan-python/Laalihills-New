import { Icon } from "../ui/Icon.jsx";
import BoxedSet from "../shop/BoxedSet.jsx";
import ProductGrid from "../shop/ProductGrid.jsx";

export default function ShopSection() {
  return (
    <div id="shop">
      <section
        id="coffee"
        className="line2"
        aria-labelledby="coffee-title"
      >
        <div className="line2__head band band--soil">
          <div className="line2__words">
            <p className="label reveal">
              <Icon name="coffee" />
              Coffee beans
            </p>
            <h2 id="coffee-title" className="reveal">
              Three coffees, picked only when red.
            </h2>
            <p className="reveal">
              {
                "Arabica from Gulmi and Syangja, grown between 1,300 and 1,450 metres. The cherries are picked by hand, a branch at a time, and only the ripe ones. Dark, medium or light. Whole beans, 250 g, each in a pouch of its own colour."
              }
            </p>
            <div className="line2__set" id="set-beans"><BoxedSet line="beans" /></div>
          </div>
          <figure
            className="line2__pic par par--still"
            data-card="coffee-box"
          >
            <img
              src="/assets/img/shelf.webp?v=23"
              srcSet={
                "/assets/img/shelf_s.webp?v=23 1000w, /assets/img/shelf.webp?v=23 2560w"
              }
              sizes={
                "(max-width: 599px) 80vw, (max-width: 1023px) 100vw, 55vw"
              }
              alt={
                "An open red gift box with three folded paper pouches of coffee, Jhakri, Maruni and Muuiya, its illustrated lid standing behind it; a hand lets go of the ribbon beside a red cup"
              }
              width="2560"
              height="1707"
              loading="lazy"
            />
          </figure>
        </div>
        <div
          className="wrap goods"
          id="grid-beans"
          aria-label="Coffee"
        >
          <ProductGrid line="beans" />
        </div>
      </section>
      <section
        id="tea"
        className="line2 line2--rev"
        aria-labelledby="tea-title"
      >
        <div className="line2__head band band--green">
          <div className="line2__words">
            <p className="label reveal">
              <Icon name="tea" />
              Tea leaves
            </p>
            <h2 id="tea-title" className="reveal">
              Four teas, picked by fingertip.
            </h2>
            <p className="reveal">
              {
                "From Ilam, Dhankuta and Panchthar, grown between 1,500 and 1,850 metres. The leaf bruises under anything harder than a fingertip, so that is how it is picked. Black, white, oolong or herbal. Loose leaf, 50 or 100 g, each in a paper tube of its own colour."
              }
            </p>
            <div className="line2__set" id="set-leaves"><BoxedSet line="leaves" /></div>
          </div>
          <figure
            className="line2__pic par par--still"
            data-card="tea-box"
          >
            <img
              src="/assets/img/canisters.webp?v=23"
              srcSet={
                "/assets/img/canisters_s.webp?v=23 1000w, /assets/img/canisters.webp?v=23 2560w"
              }
              sizes={
                "(max-width: 599px) 80vw, (max-width: 1023px) 100vw, 55vw"
              }
              alt={
                "An open red gift box with four paper tubes of tea, Raani, Ani, Kala and Vaidya, its illustrated lid standing behind it; a hand lets go of the ribbon beside a red cup"
              }
              width="2560"
              height="1707"
              loading="lazy"
            />
          </figure>
        </div>
        <div
          className="wrap goods"
          id="grid-leaves"
          aria-label="Tea"
        >
          <ProductGrid line="leaves" />
        </div>
      </section>
    </div>
  );
}
