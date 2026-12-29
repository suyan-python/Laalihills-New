import { useEffect } from "react";

// Nav shows where you are: the section crossing the middle of the screen.
export default function useScrollSpy() {
  useEffect(() => {
    let here = null;
    const markHere = (id) => {
      here = id;
      document.querySelectorAll(".nav__links a").forEach((a) => {
        const on = Boolean(id) && a.getAttribute("href") === `#${id}`;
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
