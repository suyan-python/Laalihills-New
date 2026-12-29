export default function StoryPause() {
  return (
    <div className="pause pause--pic pause--left">
      <div className="pause__pic par">
        <img style={{ "--pos": "96%" }} src="/assets/img/pause_slow.webp?v=18" srcSet="/assets/img/pause_slow_s.webp?v=18 1500w, /assets/img/pause_slow.webp?v=18 2880w" sizes="(max-width: 599px) 120vw, (max-width: 1023px) 114vw, 114vw" alt="A single tea shoot beaded with dew at first light, misty hills soft behind it" width="2880" height="1234" loading="lazy" />
      </div>
      <div className="pause__card">
        <img src="/assets/logo/bloom_small_red.png" alt="" width="28" height="28" loading="lazy" />
        <p className="reveal">Nothing is added. Nothing is lost.</p>
      </div>
    </div>
  );
}
