import { useEffect } from "react";

// Hero on phones: the scene is wider than the screen. It glides on its own and a finger can move it.
// One browser animation, never a script-driven scroll parallax.
export default function useHeroPan() {
  useEffect(() => {
    const pan = document.querySelector(".hero__pan");
    if (!pan) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = pan.querySelector(".hero__scene");
    if (!scene) return;
    const room = () => pan.scrollWidth - pan.clientWidth - 1;
    let dir = 1, glide = null, timer, down = false, drag = null, dragged = 0, seen = true, was = 0;
    let holdFrame = 0, moveFrame = 0, moveX = 0, moveDown = false;

    const settle = () => {
      if (!glide) return;
      const x = pan.scrollLeft - new DOMMatrix(getComputedStyle(scene).transform).e;
      glide.cancel();
      glide = null;
      pan.scrollLeft = was = x;
    };
    const go = () => {
      if (reduce || glide || down || drag || !seen || room() < 4) return;
      let to = dir > 0 ? room() : 0;
      if (Math.abs(to - pan.scrollLeft) < 1) {
        dir = -dir;
        to = dir > 0 ? room() : 0;
      }
      const by = pan.scrollLeft - to;
      glide = scene.animate(
        { transform: ["translateX(0)", `translateX(${by}px)`] },
        { duration: Math.abs(by) / 0.014, fill: "forwards" },
      );
      glide.onfinish = () => { settle(); go(); };
    };
    const rest = (ms = 1400) => { clearTimeout(timer); timer = setTimeout(go, ms); };
    const hold = () => { settle(); rest(); };
    const queueHold = () => {
      if (holdFrame) return;
      holdFrame = requestAnimationFrame(() => {
        holdFrame = 0;
        if (seen) hold();
      });
    };
    const centre = () => { settle(); pan.scrollLeft = was = room() / 2; rest(2500); };

    centre();
    addEventListener("load", centre);
    let panW = innerWidth;
    const onResize = () => { if (innerWidth !== panW) { panW = innerWidth; centre(); } };
    addEventListener("resize", onResize);
    const onScroll = () => {
      if (glide) return;
      const s = pan.scrollLeft;
      if (Math.abs(s - was) > 1) dir = s > was ? 1 : -1;
      was = s;
      rest();
    };
    pan.addEventListener("scroll", onScroll, { passive: true });
    const vis = new IntersectionObserver((es) => {
      seen = es.at(-1).isIntersecting;
      seen ? rest() : settle();
    });
    vis.observe(pan);
    pan.addEventListener("pointerdown", hold, { passive: true });
    pan.addEventListener("wheel", hold, { passive: true });
    const pageScroll = () => { if (seen) queueHold(); };
    addEventListener("scroll", pageScroll, { passive: true });
    const touchStart = () => { down = true; settle(); };
    const touchEnd = (e) => { down = e.touches.length > 0; rest(); };
    pan.addEventListener("touchstart", touchStart, { passive: true });
    pan.addEventListener("touchend", touchEnd, { passive: true });
    pan.addEventListener("touchcancel", touchEnd, { passive: true });
    const mouseDown = (e) => {
      if (e.pointerType === "mouse" && room() > 4) drag = { x: e.clientX, left: pan.scrollLeft };
    };
    pan.addEventListener("pointerdown", mouseDown);
    const drop = () => {
      if (moveFrame) { cancelAnimationFrame(moveFrame); moveFrame = 0; }
      moveDown = false;
      if (drag) rest();
      drag = null;
      pan.classList.remove("is-dragging");
    };
    const preventDrag = (e) => e.preventDefault();
    pan.addEventListener("dragstart", preventDrag);
    const applyMove = () => {
      moveFrame = 0;
      if (!drag || !moveDown) return drop();
      const dx = moveX - drag.x;
      if (Math.abs(dx) > 4) { dragged = performance.now(); pan.classList.add("is-dragging"); }
      pan.scrollLeft = drag.left - dx;
      hold();
    };
    const pointerMove = (e) => {
      if (!drag) return;
      if (!e.buttons) return drop();
      moveX = e.clientX;
      moveDown = true;
      if (!moveFrame) moveFrame = requestAnimationFrame(applyMove);
    };
    addEventListener("pointermove", pointerMove, { passive: true });
    addEventListener("pointerup", drop);
    addEventListener("pointercancel", drop);
    const clickGuard = (e) => {
      if (performance.now() - dragged < 300) { e.stopPropagation(); e.preventDefault(); }
    };
    pan.addEventListener("click", clickGuard, true);

    return () => {
      clearTimeout(timer);
      if (holdFrame) cancelAnimationFrame(holdFrame);
      if (moveFrame) cancelAnimationFrame(moveFrame);
      settle();
      vis.disconnect();
      removeEventListener("load", centre);
      removeEventListener("resize", onResize);
      removeEventListener("scroll", pageScroll);
      removeEventListener("pointermove", pointerMove);
      removeEventListener("pointerup", drop);
      removeEventListener("pointercancel", drop);
    };
  }, []);
}
