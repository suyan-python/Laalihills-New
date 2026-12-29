import { useEffect, useRef } from "react";
import { PRERENDER } from "../services/prerender.js";

// Menu, solid header, back-to-top, sky depth. Shared by every page.
export default function useSiteChrome({ menuOpen, setMenuOpen, pathname }) {
  const lastScroll = useRef(0);

  useEffect(() => {
    if (PRERENDER) return;
    const ready = setTimeout(() => document.documentElement.classList.add("is-ready"), 300);
    return () => clearTimeout(ready);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      close();
      document.querySelector(".nav__menu")?.focus();
    };
    // A tap outside the menu, a tap on a link, or a wider window closes it.
    const onDown = (e) => {
      if (!e.target.closest?.(".nav")) close();
    };
    const onResize = () => {
      if (innerWidth >= 1024) close();
    };
    addEventListener("keydown", onKey);
    addEventListener("pointerdown", onDown);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("pointerdown", onDown);
      removeEventListener("resize", onResize);
    };
  }, [menuOpen, setMenuOpen]);

  // Re-read the page's moving parts after each route mount. Scroll and pointer work is
  // batched into one frame so scrolling stays on the compositor.
  useEffect(() => {
    if (PRERENDER) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.querySelector(".nav");
    const up = document.querySelector(".totop");
    const end = document.querySelector(".foot__sign");
    const hero = document.querySelector(".hero");

    let endVisible = !end;
    let endObserver;
    if (end) {
      endObserver = new IntersectionObserver(([entry]) => {
        endVisible = entry.isIntersecting;
        schedule();
      });
      endObserver.observe(end);
    }

    let frame = 0;
    const paint = () => {
      frame = 0;
      const y = scrollY;
      nav?.classList.toggle("is-solid", y > 24);
      const back = innerWidth >= 768 || y < lastScroll.current;
      lastScroll.current = y;
      up?.classList.toggle(
        "is-on",
        Boolean(back && y > innerHeight * 1.5 && !endVisible),
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    addEventListener("scroll", schedule, { passive: true });
    schedule();

    let moveFrame = 0;
    let px = 0;
    let py = 0;
    const layers = hero ? [...hero.querySelectorAll("[data-depth]")] : [];
    const applyMove = () => {
      moveFrame = 0;
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      const x = (px - r.left) / r.width - 0.5;
      const y = (py - r.top) / r.height - 0.5;
      for (const l of layers) {
        const k = +l.dataset.depth;
        l.style.translate = `${(-x * 16 * k).toFixed(1)}px ${(-y * 8 * k).toFixed(1)}px`;
      }
    };
    const onMove = !reduce && hero && matchMedia("(pointer: fine)").matches
      ? (e) => {
          px = e.clientX;
          py = e.clientY;
          if (!moveFrame) moveFrame = requestAnimationFrame(applyMove);
        }
      : null;
    if (onMove) hero.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      removeEventListener("scroll", schedule);
      if (frame) cancelAnimationFrame(frame);
      if (moveFrame) cancelAnimationFrame(moveFrame);
      endObserver?.disconnect();
      if (onMove) hero.removeEventListener("pointermove", onMove);
    };
  }, [pathname]);
}
