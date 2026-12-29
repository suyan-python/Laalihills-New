export default function StoryPhoto() {
  return (
    <figure className="home-photo">
      <div className="par par--still">
        <img src="/assets/img/story_cup.webp?v=22" srcSet="/assets/img/story_cup_s.webp?v=22 1500w, /assets/img/story_cup.webp?v=22 2400w" sizes="(max-width: 599px) 120vw, (max-width: 1023px) 114vw, 114vw" alt="A daughter home from abroad leans on her father’s shoulder on a carved wooden veranda, red cups in their hands, green terraces behind them" width="2400" height="1350" loading="lazy" />
      </div>
      <figcaption className="reveal">For the ones who are far from the hills, and the ones who never left.</figcaption>
    </figure>
  );
}
