import { useEffect } from "react";

// Reveal and is-away observers. No script moves anything with scroll: Safari shakes when scripts try to keep up.
export default function useReveal(deps = []) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      }),
      { rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll(".reveal, .rise").forEach((el) => io.observe(el));

    const away = new IntersectionObserver((entries) =>
      entries.forEach((en) => en.target.classList.toggle("is-away", !en.isIntersecting)));
    document
      .querySelectorAll(".hero, .say2__words, .foot__ridge, .closing__mark")
      .forEach((el) => away.observe(el));

    return () => {
      io.disconnect();
      away.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
