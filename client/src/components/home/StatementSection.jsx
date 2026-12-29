export default function StatementSection() {
  return (
    <section className="say2" aria-label="Laali Hills">
      <div className="wrap say2__in">
        <div className="say2__words">
          <h2 className="say__line reveal">
            Best brews
            <br />
            from the higher belts.
          </h2>
          <p className="say__text reveal">
            {
              "Seven small lots of coffee and tea from Nepal, picked by hand, mostly by the women of the hills. Only a little comes down each season."
            }
          </p>
          <div className="ctas reveal">
            <a
              className="btn"
              href="#named-for-you"
              style={{ "--to": "var(--lh-laali-red)" }}
            >
              Choose yours
            </a>
            <a className="btn btn--line" href="#gifts">
              Gift someone
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
