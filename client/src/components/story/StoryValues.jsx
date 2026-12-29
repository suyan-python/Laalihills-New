export default function StoryValues() {
  return (
    <section className="s-sec band band--ink" aria-labelledby="s-values">
      <div className="wrap">
        <div className="sec-head">
          <p className="label reveal">Our word</p>
          <div>
            <h2 id="s-values" className="display reveal">What we promise you.</h2>
          </div>
        </div>
        <ol className="ledger ledger--row">
          <li className="reveal" style={{ "--i": "0" }}>
            <h3>We will always say where.</h3>
            <p>District, altitude and harvest on every pack.</p>
          </li>
          <li className="reveal" style={{ "--i": "1" }}>
            <h3>We will always say who.</h3>
            <p>Real people of the hills, named and drawn with respect.</p>
          </li>
          <li className="reveal" style={{ "--i": "2" }}>
            <h3>We will not shout.</h3>
            <p>No clichés and no noise. Paper, ink and one red.</p>
          </li>
          <li className="reveal" style={{ "--i": "3" }}>
            <h3>We will not hurry it.</h3>
            <p>Picked by hand, chosen by taste, packed to be given.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
