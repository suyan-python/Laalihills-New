export default function IconSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" style={{ display: "none" }}>
      <symbol id="lh-coffee" viewBox="0 0 48 48">
        <ellipse
          cx="16.2"
          cy="24"
          rx="9.4"
          ry="15.6"
          transform="rotate(-32 16.2 24)"
        ></ellipse>
        <path d="M24,18.7A9.4 15.6 32 1 1 24,37.5"></path>
        <path
          transform="rotate(-32 16.2 24)"
          d="M16.2 8.4c7.5 9.4 -7.5 21.8 0 31.2"
        ></path>
        <path
          transform="rotate(32 31.8 24)"
          d="M31.8 8.4c-7.5 9.4 7.5 21.8 0 31.2"
        ></path>
      </symbol>
      <symbol id="lh-tea" viewBox="0 0 48 48">
        <path d="M24 35C12 36 5.5 27 5.5 13c11.5 0 18.5 9 18.5 22z"></path>
        <path
          transform="matrix(-1 0 0 1 48 0)"
          d="M24 35C12 36 5.5 27 5.5 13c11.5 0 18.5 9 18.5 22z"
        ></path>
        <path
          d={
            "M18.7 17.5C18.5 12 20.5 8 24 4.5c3.5 3.5 5.5 7.5 5.3 13M24 35c0 3.5-.6 6-2.5 8.5M12.5 20.5l5.5 7M35.5 20.5l-5.5 7"
          }
        ></path>
      </symbol>
      <symbol id="lh-altitude" viewBox="0 -2 48 48">
        <path d="M5 38l13-20 7 10 5-7 13 17z"></path>
        <path d="M38 20V6M34 10l4-4 4 4"></path>
      </symbol>
      <symbol id="lh-origin" viewBox="0 1.5 48 48">
        <path d="M24 42s-12-12-12-21a12 12 0 0124 0c0 9-12 21-12 21z"></path>
        <circle cx="24" cy="21" r="4"></circle>
      </symbol>
      <symbol id="lh-roast" viewBox="0 2 48 48">
        <path
          d={
            "M24 42c-8 0-12-6-12-12 0-8 8-10 8-20 6 4 8 8 7 13 3-1 4-4 4-6 4 4 5 8 5 13 0 6-4 12-12 12z"
          }
        ></path>
      </symbol>
      <symbol id="lh-weight" viewBox="0 0 48 48">
        <path d="M10 40h28l-4-22H14z"></path>
        <circle cx="24" cy="12" r="4"></circle>
        <path d="M19 30h10"></path>
      </symbol>
      <symbol id="lh-gift" viewBox="0 1 48 48">
        <path d="M6 21.5h36v7H6zM9.5 28.5h29v15h-29zM24 21.5v22"></path>
        <g transform="translate(24 21.5)">
          <path
            transform="rotate(-42)"
            d={
              "M0 0C-3.5 -5.4 -7 -8.3 -7 -12.2C-7 -16.3 -2.1 -17.6 0 -11.5C2.1 -17.6 7 -16.3 7 -12.2C7 -8.3 3.5 -5.4 0 0z"
            }
          ></path>
          <path
            transform="rotate(42)"
            d={
              "M0 0C-3.5 -5.4 -7 -8.3 -7 -12.2C-7 -16.3 -2.1 -17.6 0 -11.5C2.1 -17.6 7 -16.3 7 -12.2C7 -8.3 3.5 -5.4 0 0z"
            }
          ></path>
        </g>
      </symbol>
      <symbol id="lh-delivery" viewBox="0 1 48 48">
        <path d="M6 16l18-9 18 9v18l-18 9-18-9z"></path>
        <path d="M6 16l18 9 18-9M24 25v18"></path>
      </symbol>
      <symbol id="lh-scan" viewBox="0 0 48 48">
        <path d="M8 16V8h8M32 8h8v8M40 32v8h-8M16 40H8v-8"></path>
        <path d="M16 24h16"></path>
      </symbol>
      <symbol id="lh-the-cast" viewBox="0 1.5 48 48">
        <circle cx="24" cy="16" r="7"></circle>
        <path d="M10 42c0-8 6-14 14-14s14 6 14 14"></path>
      </symbol>
      <symbol id="lh-bag" viewBox="0 0 20 20">
        <path d="M3.5 6.5h13l-1 11h-11zM7 6.5V5a3 3 0 0 1 6 0v1.5"></path>
      </symbol>
      <symbol id="lh-close" viewBox="0 0 20 20">
        <path d="M4 4l12 12M16 4L4 16"></path>
      </symbol>
    </svg>
  );
}
