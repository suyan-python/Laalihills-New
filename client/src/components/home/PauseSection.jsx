export default function PauseSection() {
  return (
    <div className="pause pause--pic pause--left">
      <div className="pause__pic par">
        <img
          style={{ "--pos": "96%" }}
          src="/assets/img/maker_wide.webp?v=18"
          srcSet={
            "/assets/img/maker_wide_s.webp?v=18 1500w, /assets/img/maker_wide.webp?v=18 2880w"
          }
          sizes={
            "(max-width: 599px) 120vw, (max-width: 1023px) 114vw, 114vw"
          }
          alt={
            "A coffee branch heavy with ripe red cherries in morning light, terraced hills soft behind it"
          }
          width="2880"
          height="1234"
          loading="lazy"
        />
      </div>
      <div className="pause__card">
        <img
          src="/assets/logo/bloom_small_red.png"
          alt=""
          width="28"
          height="28"
          loading="lazy"
        />
        <p className="reveal">The hills say when it is ready.</p>
        <a className="btn btn--line reveal" href="#coffee">
          Choose a coffee
        </a>
      </div>
    </div>
  );
}
