import { useEffect, useRef, useState } from "react";
import { byId, fullKind, money } from "../../services/catalog.js";

export default function HeroCard() {
  const ref = useRef(null);
  const [state, setState] = useState(null);

  useEffect(() => {
    const card = ref.current;
    const hero = document.querySelector(".hero");
    if (!card || !hero || !matchMedia("(hover: hover)").matches) return;
    let away;

    const hide = () => { away = setTimeout(() => setState(null), 200); };
    const show = (fig) => {
      clearTimeout(away);
      const p = byId[fig.dataset.open];
      if (!p) return;
      const h = hero.getBoundingClientRect();
      const r = fig.getBoundingClientRect();
      setState({ p, hero: h, fig: r });
    };

    const figs = [...hero.querySelectorAll(".fig")];
    const enterCard = () => clearTimeout(away);
    const handlers = new Map();
    figs.forEach((f) => {
      const onShow = () => show(f);
      handlers.set(f, onShow);
      f.addEventListener("pointerenter", onShow);
      f.addEventListener("focus", onShow);
      f.addEventListener("pointerleave", hide);
      f.addEventListener("blur", hide);
    });
    card.addEventListener("pointerenter", enterCard);
    card.addEventListener("pointerleave", hide);
    return () => {
      clearTimeout(away);
      figs.forEach((f) => {
        const onShow = handlers.get(f);
        f.removeEventListener("pointerenter", onShow);
        f.removeEventListener("focus", onShow);
        f.removeEventListener("pointerleave", hide);
        f.removeEventListener("blur", hide);
      });
      card.removeEventListener("pointerenter", enterCard);
      card.removeEventListener("pointerleave", hide);
    };
  }, []);

  // Position after render so offsetWidth/Height are measured.
  useEffect(() => {
    const card = ref.current;
    if (!card || !state) return;
    const { hero, fig } = state;
    const w = card.offsetWidth;
    const h = card.offsetHeight;
    card.style.left = `${Math.max(12, Math.min(hero.width - w - 12, fig.left - hero.left + fig.width / 2 - w / 2))}px`;
    card.style.top = `${Math.max(12, 76 - hero.top, fig.top - hero.top - h - 8)}px`;
  }, [state]);

  const p = state?.p;
  return (
    <div className="hero__card" id="hero-card" hidden={!p} ref={ref}>
      {p && (
        <>
          <p className="label">{fullKind(p)}</p>
          <h3>{p.name}</h3>
          {p.notes && <p className="hero__card-notes">{p.notes}</p>}
          <div className="hero__card-buy">
            <span className="price">{money(p.price)}</span>
            <button className="btn btn--sm" type="button" data-add={p.id}>Add to bag</button>
          </div>
        </>
      )}
    </div>
  );
}
