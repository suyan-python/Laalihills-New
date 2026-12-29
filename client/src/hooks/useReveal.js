import { useEffect } from "react";
import { PRERENDER } from "../services/prerender.js";

// Reveal and is-away observers. No script moves anything with scroll: Safari shakes when scripts try to keep up.
export default function useReveal(deps = []) {
  useEffect(() => {
    if (PRERENDER) return;
    const root = document.documentElement;
    const els = [...document.querySelectorAll(".reveal, .rise")];

    // First run on a prerendered page: what is already on screen stays visible, and
    // only then do we switch on the scroll-in motion for everything below it. The
    // first paint therefore never waits for scripts or fonts to reveal the copy.
    if (!root.classList.contains("lh-anim")) {
      const fold = innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top < fold && r.bottom > 0) el.classList.add("is-in");
      }
      root.classList.add("lh-anim");
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    const watch = (el) => {
      if (!el.classList.contains("is-in")) io.observe(el);
    };
    els.forEach(watch);

    // A page chunk can arrive after the layout has mounted (a direct tap before the
    // prefetch has finished). Watch for its sections and bring them in too.
    const mo = new MutationObserver((records) => {
      for (const rec of records) {
        for (const node of rec.addedNodes) {
          if (node.nodeType !== 1) continue;
          if (node.matches(".reveal, .rise")) watch(node);
          node.querySelectorAll?.(".reveal, .rise").forEach(watch);
        }
      }
    });
    mo.observe(document.getElementById("root") || document.body, {
      childList: true,
      subtree: true,
    });

    const away = new IntersectionObserver((entries) =>
      entries.forEach((en) => en.target.classList.toggle("is-away", !en.isIntersecting)));
    document
      .querySelectorAll(".hero, .say2__words, .foot__ridge, .closing__mark")
      .forEach((el) => away.observe(el));

    return () => {
      mo.disconnect();
      io.disconnect();
      away.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
