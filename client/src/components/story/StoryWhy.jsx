export default function StoryWhy() {
  return (
    <section className="wrap s-sec s-two" aria-labelledby="s-problem">
      <div className="s-two__stick">
        <p className="label reveal">Why we began</p>
        <h2 id="s-problem" className="h1 reveal">Most of what grows here loses its name.</h2>
        <p className="lead reveal">By the time hill coffee and tea reach a cup, something has usually been taken away.</p>
      </div>
      <ol className="ledger">
        <li className="reveal">
          <h3>First the place.</h3>
          <p>Blended and sold by the kilo, under someone else's name.</p>
        </li>
        <li className="reveal">
          <h3>Then the people.</h3>
          <p>No one says whose hands picked it, or how carefully.</p>
        </li>
        <li className="reveal">
          <h3>Then the feeling.</h3>
          <p>What is left is a picture of a mountain on a box.</p>
        </li>
        <li className="reveal">
          <h3>We wanted to bring it down whole.</h3>
          <p>The hill, the people and the care, all the way to your table.</p>
        </li>
      </ol>
    </section>
  );
}
