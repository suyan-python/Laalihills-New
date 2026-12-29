import HeroCard from "./HeroCard.jsx";

export default function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="sr-only">
        Laali Hills. Best brews from the higher belts.
      </h1>
      <div
        className="hero__clouds"
        data-depth="0.6"
        aria-hidden="true"
      >
        <svg className="cloud cloud--1" viewBox="0 0 300 120">
          <path
            className="c-body"
            d={
              "M2 100C28 100 56 96 65 76L233 78C240 96 270 96 298 90C278 98 262 106 240 101C214 112 180 101 150 107C112 113 100 97 70 101C52 107 30 108 2 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="150"
            cy="62"
            r="40"
          ></circle>
          <path
            className="c-line"
            d={
              "M110 62A40 40 0 0 1 190 62A24.8 24.8 0 0 1 140.4 62A13.6 13.6 0 0 1 167.6 62"
            }
          ></path>
          <circle
            className="c-body"
            cx="92"
            cy="76"
            r="27"
          ></circle>
          <path
            className="c-line"
            d={
              "M119 76A27 27 0 0 0 65 76A16.7 16.7 0 0 0 98.5 76A9.2 9.2 0 0 0 80.1 76"
            }
          ></path>
          <circle
            className="c-body"
            cx="208"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M183 78A25 25 0 0 1 233 78A15.5 15.5 0 0 1 202 78A8.5 8.5 0 0 1 219 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M2 100C28 100 56 96 65 76M298 90C270 96 240 96 233 78M298 90C278 98 262 106 240 101C214 112 180 101 150 107C112 113 100 97 70 101C52 107 30 108 2 100"
            }
          ></path>
        </svg>
        <svg className="cloud cloud--2" viewBox="0 0 300 120">
          <path
            className="c-body"
            d={
              "M40 100C62 100 90 94 98 70L203 78C210 96 240 98 262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="128"
            cy="70"
            r="30"
          ></circle>
          <path
            className="c-line"
            d={
              "M158 70A30 30 0 0 0 98 70A18.6 18.6 0 0 0 135.2 70A10.2 10.2 0 0 0 114.8 70"
            }
          ></path>
          <circle
            className="c-body"
            cx="178"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M153 78A25 25 0 0 1 203 78A15.5 15.5 0 0 1 172 78A8.5 8.5 0 0 1 189 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M40 100C62 100 90 94 98 70M262 94C240 98 210 96 203 78M262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100"
            }
          ></path>
        </svg>
        <svg className="cloud cloud--3" viewBox="0 0 300 120">
          <path
            className="c-body"
            d={
              "M2 100C28 100 56 96 65 76L233 78C240 96 270 96 298 90C278 98 262 106 240 101C214 112 180 101 150 107C112 113 100 97 70 101C52 107 30 108 2 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="150"
            cy="62"
            r="40"
          ></circle>
          <path
            className="c-line"
            d={
              "M110 62A40 40 0 0 1 190 62A24.8 24.8 0 0 1 140.4 62A13.6 13.6 0 0 1 167.6 62"
            }
          ></path>
          <circle
            className="c-body"
            cx="92"
            cy="76"
            r="27"
          ></circle>
          <path
            className="c-line"
            d={
              "M119 76A27 27 0 0 0 65 76A16.7 16.7 0 0 0 98.5 76A9.2 9.2 0 0 0 80.1 76"
            }
          ></path>
          <circle
            className="c-body"
            cx="208"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M183 78A25 25 0 0 1 233 78A15.5 15.5 0 0 1 202 78A8.5 8.5 0 0 1 219 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M2 100C28 100 56 96 65 76M298 90C270 96 240 96 233 78M298 90C278 98 262 106 240 101C214 112 180 101 150 107C112 113 100 97 70 101C52 107 30 108 2 100"
            }
          ></path>
        </svg>
        <svg className="cloud cloud--4" viewBox="0 0 300 120">
          <path
            className="c-body"
            d={
              "M40 100C62 100 90 94 98 70L203 78C210 96 240 98 262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="128"
            cy="70"
            r="30"
          ></circle>
          <path
            className="c-line"
            d={
              "M158 70A30 30 0 0 0 98 70A18.6 18.6 0 0 0 135.2 70A10.2 10.2 0 0 0 114.8 70"
            }
          ></path>
          <circle
            className="c-body"
            cx="178"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M153 78A25 25 0 0 1 203 78A15.5 15.5 0 0 1 172 78A8.5 8.5 0 0 1 189 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M40 100C62 100 90 94 98 70M262 94C240 98 210 96 203 78M262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100"
            }
          ></path>
        </svg>
        <svg
          className="cloud cloud--far cloud--5"
          viewBox="0 0 300 120"
        >
          <path
            className="c-body"
            d={
              "M40 100C62 100 90 94 98 70L203 78C210 96 240 98 262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="128"
            cy="70"
            r="30"
          ></circle>
          <path
            className="c-line"
            d={
              "M158 70A30 30 0 0 0 98 70A18.6 18.6 0 0 0 135.2 70A10.2 10.2 0 0 0 114.8 70"
            }
          ></path>
          <circle
            className="c-body"
            cx="178"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M153 78A25 25 0 0 1 203 78A15.5 15.5 0 0 1 172 78A8.5 8.5 0 0 1 189 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M40 100C62 100 90 94 98 70M262 94C240 98 210 96 203 78M262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100"
            }
          ></path>
        </svg>
        <svg
          className="cloud cloud--far cloud--6"
          viewBox="0 0 300 120"
        >
          <path
            className="c-body"
            d={
              "M40 100C62 100 90 94 98 70L203 78C210 96 240 98 262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="128"
            cy="70"
            r="30"
          ></circle>
          <path
            className="c-line"
            d={
              "M158 70A30 30 0 0 0 98 70A18.6 18.6 0 0 0 135.2 70A10.2 10.2 0 0 0 114.8 70"
            }
          ></path>
          <circle
            className="c-body"
            cx="178"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M153 78A25 25 0 0 1 203 78A15.5 15.5 0 0 1 172 78A8.5 8.5 0 0 1 189 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M40 100C62 100 90 94 98 70M262 94C240 98 210 96 203 78M262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100"
            }
          ></path>
        </svg>
        <svg
          className="cloud cloud--far cloud--7"
          viewBox="0 0 300 120"
        >
          <path
            className="c-body"
            d={
              "M40 100C62 100 90 94 98 70L203 78C210 96 240 98 262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100Z"
            }
          ></path>
          <circle
            className="c-body"
            cx="128"
            cy="70"
            r="30"
          ></circle>
          <path
            className="c-line"
            d={
              "M158 70A30 30 0 0 0 98 70A18.6 18.6 0 0 0 135.2 70A10.2 10.2 0 0 0 114.8 70"
            }
          ></path>
          <circle
            className="c-body"
            cx="178"
            cy="78"
            r="25"
          ></circle>
          <path
            className="c-line"
            d={
              "M153 78A25 25 0 0 1 203 78A15.5 15.5 0 0 1 172 78A8.5 8.5 0 0 1 189 78"
            }
          ></path>
          <path
            className="c-line"
            d={
              "M40 100C62 100 90 94 98 70M262 94C240 98 210 96 203 78M262 94C240 104 215 100 196 103C170 110 140 100 118 104C96 108 70 106 40 100"
            }
          ></path>
        </svg>
      </div>
      <svg
        className="hero__birds hero__birds--1"
        aria-hidden="true"
        viewBox="0 0 120 40"
      >
        <g
          fill="none"
          stroke="#2B2523"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M10 21q5-7 10-1q5-6 10 1"></path>
          <path d="M44 10q4-5.5 8-1q4-4.5 8 1"></path>
          <path d="M70 27q3.5-5 7-1q3.5-4 7 1"></path>
          <path d="M97 15q3-4 6-.8q3-3.2 6 .8"></path>
        </g>
      </svg>
      <svg
        className="hero__birds hero__birds--2"
        aria-hidden="true"
        viewBox="0 0 120 40"
      >
        <g
          fill="none"
          stroke="#2B2523"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 14q4-5.5 8-1q4-4.5 8 1"></path>
          <path d="M52 26q3.5-5 7-1q3.5-4 7 1"></path>
          <path d="M88 9q3-4 6-.8q3-3.2 6 .8"></path>
        </g>
      </svg>
      <svg
        className="hero__birds hero__birds--3"
        aria-hidden="true"
        viewBox="0 0 120 40"
      >
        <g
          fill="none"
          stroke="#2B2523"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22q4-5.5 8-1q4-4.5 8 1"></path>
          <path d="M48 11q3.5-5 7-1q3.5-4 7 1"></path>
          <path d="M82 25q3-4 6-.8q3-3.2 6 .8"></path>
        </g>
      </svg>
      <div className="hero__word" data-depth="1">
        <img src="/assets/logo/wordmark_red.svg" alt="लाली, Laali" />
        <i></i>
      </div>
      <div className="hero__pan">
        <div className="hero__scene">
          <img
            className="hero__land"
            src="/assets/img/landscape.webp?v=14"
            alt={
              "Illustrated hills of Nepal: tea terraces, a band of cloud and the Himalaya above"
            }
            width="2400"
            height="1340"
            fetchPriority="high"
          />
          <img
            className="hero__ground"
            src="/assets/img/hero_ground.webp?v=2"
            alt=""
            width="2880"
            height="270"
          />
          <span className="mist mist--1" aria-hidden="true"></span>
          <span className="mist mist--2" aria-hidden="true"></span>
          <button
            className="fig fig--kala"
            type="button"
            data-open="kala"
            aria-label="Kala, oolong. View."
          >
            <img
              src="/assets/cast/stand_kala_s.webp?v=4"
              alt=""
              width="1061"
              height="965"
            />
          </button>
          <button
            className="fig fig--raani"
            type="button"
            data-open="raani"
            aria-label="Raani, black tea. View."
          >
            <img
              src="/assets/cast/stand_raani_s.webp?v=4"
              alt=""
              width="370"
              height="1050"
            />
          </button>
          <button
            className="fig fig--ani"
            type="button"
            data-open="ani"
            aria-label="Ani, white tea. View."
          >
            <img
              src="/assets/cast/stand_ani_s.webp?v=4"
              alt=""
              width="842"
              height="1050"
            />
          </button>
          <button
            className="fig fig--maruni"
            type="button"
            data-open="maruni"
            aria-label="Maruni, medium roast. View."
          >
            <img
              src="/assets/cast/stand_maruni_s.webp?v=4"
              alt=""
              width="815"
              height="1050"
            />
          </button>
          <button
            className="fig fig--jhakri"
            type="button"
            data-open="jhakri"
            aria-label="Jhakri, dark roast. View."
          >
            <img
              src="/assets/cast/stand_jhakri_s.webp?v=4"
              alt=""
              width="472"
              height="1050"
            />
          </button>
          <button
            className="fig fig--muuiya"
            type="button"
            data-open="muuiya"
            aria-label="Muuiya, light roast. View."
          >
            <img
              src="/assets/cast/stand_muuiya_s.webp?v=4"
              alt=""
              width="617"
              height="1050"
            />
          </button>
          <button
            className="fig fig--vaidya"
            type="button"
            data-open="vaidya"
            aria-label="Vaidya, herbal. View."
          >
            <img
              src="/assets/cast/stand_vaidya_s.webp?v=4"
              alt=""
              width="581"
              height="1050"
            />
          </button>
        </div>
      </div>
      <div className="hero__fore" aria-hidden="true">
        <img
          className="fore fore--coffee"
          src="/assets/img/fore_coffee.webp?v=14"
          alt=""
          width="964"
          height="1044"
        />
        <img
          className="fore fore--tea"
          src="/assets/img/fore_tea.webp?v=14"
          alt=""
          width="856"
          height="1328"
        />
      </div>
      <HeroCard />
    </section>
  );
}
