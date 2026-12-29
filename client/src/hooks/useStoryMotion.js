import { useEffect } from "react";

// Our story: the altitude beside each shelf counts down as its stops cross the middle,
// and the picture in the middle of the women section follows the words.
export default function useStoryMotion() {
  useEffect(() => {
    const stops = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const m = en.target.closest(".way")?.querySelector(".meter output");
      if (!m || m.textContent === en.target.dataset.alt) return;
      m.textContent = en.target.dataset.alt;
      m.classList.remove("tick");
      void m.offsetWidth;
      m.classList.add("tick");
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".stop[data-alt]").forEach((el) => stops.observe(el));

    const said = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting)
        document.querySelectorAll(".her3__pic").forEach((p) =>
          p.classList.toggle("is-on", p === en.target.previousElementSibling));
    }), { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll(".her3__say").forEach((el) => said.observe(el));

    return () => {
      stops.disconnect();
      said.disconnect();
    };
  }, []);
}
