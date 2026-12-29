export default function StoryMeans() {
  return (
    <section className="means" aria-labelledby="s-means">
      <div className="wrap">
        <div className="means__head">
          <p className="label reveal">The name</p>
          <h2 id="s-means" className="display reveal">
            <em>Red means the land is giving.</em>
    {" It is the only red we borrow."}
          </h2>
          <p className="lead reveal">Laali is red in bloom. It is the colour the hills wear when they are giving, and the colour the women of the hills wear every day.</p>
        </div>
        <ul className="means__four">
          <li className="reveal">
            <div className="means__pic">
              <img src="/assets/img/red_laligurans.webp?v=23" srcSet="/assets/img/red_laligurans_s.webp?v=23 700w, /assets/img/red_laligurans.webp?v=23 1200w" sizes="(max-width: 899px) 46vw, 22vw" alt="A laligurans tree in red flower above a sea of cloud" width="1200" height="1500" loading="lazy" />
            </div>
            <h3>Laligurans</h3>
            <p>The hill flower. In spring it turns whole ridges red.</p>
          </li>
          <li className="reveal">
            <div className="means__pic">
              <img src="/assets/img/red_tika.webp?v=27" srcSet="/assets/img/red_tika_s.webp?v=27 700w, /assets/img/red_tika.webp?v=27 1200w" sizes="(max-width: 899px) 46vw, 22vw" alt="A grandmother’s hand, in gold bangles and a green silk sleeve, has just pressed a red tika on a young woman’s forehead; her eyes are closed and she begins to smile" width="1200" height="1500" loading="lazy" />
            </div>
            <h3>The tika</h3>
            <p>The red mark of a blessing, given by hand before the day begins.</p>
          </li>
          <li className="reveal">
            <div className="means__pic">
              <img src="/assets/img/red_flower.webp?v=26" srcSet="/assets/img/red_flower_s.webp?v=26 700w, /assets/img/red_flower.webp?v=26 1200w" sizes="(max-width: 899px) 46vw, 22vw" alt="A woman in ivory silk rests her fingertips on the red rhododendron she has just tucked into her dark hair, the hills soft beyond her" width="1200" height="1500" loading="lazy" />
            </div>
            <h3>The flower in her hair</h3>
            <p>Hibiscus or laligurans, tucked behind the ear on the way to the terraces.</p>
          </li>
          <li className="reveal">
            <div className="means__pic">
              <img src="/assets/img/red_cherry.webp?v=23" srcSet="/assets/img/red_cherry_s.webp?v=23 700w, /assets/img/red_cherry.webp?v=23 1200w" sizes="(max-width: 899px) 46vw, 22vw" alt="One ripe red cherry on a coffee branch where all the others are still green" width="1200" height="1500" loading="lazy" />
            </div>
            <h3>The cherry</h3>
            <p>Coffee is picked when the cherry is red, and not before.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
