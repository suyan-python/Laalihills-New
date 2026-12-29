// True while react-snap is capturing the static HTML at build time. Effects that
// only decorate the live page (scroll-in classes, active nav, holiday timing,
// network config) stay quiet then, so the snapshot is the plain first render and
// hydrates without a single attribute mismatch.
export const PRERENDER =
  typeof navigator !== "undefined" && navigator.userAgent === "ReactSnap";
