import { useEffect } from "react";
import { PRERENDER } from "../services/prerender.js";

// Nav shows where you are: the section crossing the middle of the screen.
export default function useScrollSpy() {
  useEffect(() => {
    if (PRERENDER) return;
    let here = null;
    const markHere = (id) => {
      here = id;
      document.querySelectorAll(".nav__links a, .tabbar a").forEach((a) => {
        const href = a.getAttribute("href") || "";
        const on = Boolean(id) && (href === `#${id}` || href === `/#${id}`);
        a.classList.toggle("is-here", on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) markHere(en.target.id);
        else if (here === en.target.id) markHere(null);
      }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ["coffee", "tea", "gifts", "corporate"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);
}
