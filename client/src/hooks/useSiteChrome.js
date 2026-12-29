import { useEffect, useRef } from "react";

// Menu, solid header, back-to-top, sky depth. Shared by every page.
export default function useSiteChrome({ menuOpen, setMenuOpen }) {
  const lastScroll = useRef(0);

  useEffect(() => {
    const ready = setTimeout(() => document.documentElement.classList.add("is-ready"), 300);
    const onKey = (e) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        document.querySelector(".nav__menu")?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      clearTimeout(ready);
      removeEventListener("keydown", onKey);
    };
  }, [menuOpen, setMenuOpen]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.querySelector(".nav");
    const up = document.querySelector(".totop");
    const end = document.querySelector(".foot__sign");
    const hero = document.querySelector(".hero");

    const scrolled = () => {
      nav?.classList.toggle("is-solid", scrollY > 24);
      const back = innerWidth >= 768 || scrollY < lastScroll.current;
      lastScroll.current = scrollY;
      up?.classList.toggle(
        "is-on",
        Boolean(back && scrollY > innerHeight * 1.5 && end && end.getBoundingClientRect().top > innerHeight),
      );
    };
    addEventListener("scroll", scrolled, { passive: true });
    scrolled();

    const onMove = hero && !reduce && matchMedia("(pointer: fine)").matches
      ? (e) => {
          const r = hero.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          hero.querySelectorAll("[data-depth]").forEach((l) => {
            const k = +l.dataset.depth;
            l.style.translate = `${(-x * 16 * k).toFixed(1)}px ${(-y * 8 * k).toFixed(1)}px`;
          });
        }
      : null;
    if (onMove) hero.addEventListener("pointermove", onMove);

    return () => {
      removeEventListener("scroll", scrolled);
      if (onMove) hero.removeEventListener("pointermove", onMove);
    };
  }, []);
}
