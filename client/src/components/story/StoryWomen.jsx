import { Link } from "react-router-dom";

export default function StoryWomen() {
  return (
    <section id="her" className="her3 lav" aria-labelledby="s-her">
      <div className="wrap her3__in">
        <p className="label her3__label reveal">The women of the hills</p>
        <figure className="her3__pic par par--still is-on">
          <img src="/assets/img/story_pluck.webp?v=27" srcSet="/assets/img/story_pluck_s.webp?v=27 1000w, /assets/img/story_pluck.webp?v=27 1800w" sizes="(max-width: 1023px) 92vw, 32vw" alt="A tea grower walks between the rows, one hand trailing over the bushes to feel which leaves are ready" width="1800" height="2250" loading="lazy" />
        </figure>
        <div className="her3__say her3__say--1">
          <h2 id="s-her" className="reveal">The best of it passes through her hands.</h2>
          <p className="reveal">In these hills, most of the picking, rolling and sorting is done by women. They pick with their fingertips, two leaves and a bud at a time, because the leaf bruises under anything harder. Only what is ready comes down.</p>
        </div>
        <figure className="her3__pic par par--still">
          <img src="/assets/img/her_pick.webp?v=22" srcSet="/assets/img/her_pick_s.webp?v=22 1000w, /assets/img/her_pick.webp?v=22 1800w" sizes="(max-width: 1023px) 92vw, 32vw" alt="She bends over the tea bush and picks one shoot of two leaves and a bud with her fingertips" width="1800" height="2250" loading="lazy" />
        </figure>
        <div className="her3__say her3__say--2">
          <h3 className="reveal">Up here, softness is the skill.</h3>
          <p className="reveal">The best leaf goes to the lightest hand. It takes years to learn and it cannot be hurried.</p>
        </div>
        <figure className="her3__pic par par--still">
          <img src="/assets/img/her_roll.webp?v=28" srcSet="/assets/img/her_roll_s.webp?v=28 1000w, /assets/img/her_roll.webp?v=28 1800w" sizes="(max-width: 1023px) 92vw, 32vw" alt="A daughter rolls a small twist of tea leaves between her palms while her mother’s fingertips show her how lightly to press" width="1800" height="2250" loading="lazy" />
        </figure>
        <div className="her3__say her3__say--3">
          <h3 className="reveal">A skill handed down.</h3>
          <p className="reveal">A grower shows her daughter how to roll a leaf without breaking it. What passes between them is a way of paying attention, and you can taste it.</p>
          <p className="her3__close reveal">Gathered by hand. The best of it.</p>
          <Link className="btn reveal" to="/#shop">Meet what they make</Link>
        </div>
      </div>
    </section>
  );
}
