import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { BagProvider } from "./context/BagContext.jsx";
import { ShopUiProvider } from "./context/ShopUiContext.jsx";
import App, { preloadOtherPages, preloadRoute } from "./App.jsx";
import SkipLink from "./components/ui/SkipLink.jsx";
import "./styles/index.css";

const root = document.getElementById("root");
const tree = (
  <BagProvider>
    <ShopUiProvider>
      <BrowserRouter>
        <SkipLink />
        <App />
      </BrowserRouter>
    </ShopUiProvider>
  </BagProvider>
);

// The build writes real HTML for every route (react-snap), so React adopts the page
// instead of replacing it: no flash, no layout shift, and the first paint stays.
// In development, or when the snap step was skipped, the root is empty and we mount fresh.
const start = () => {
  if (root.firstElementChild) hydrateRoot(root, tree);
  else createRoot(root).render(tree);

  // Warm the other page chunks once the browser is free.
  const idle =
    window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  idle(
    () => {
      const connection = navigator.connection;
      if (connection && connection.saveData) return;
      preloadOtherPages(location.pathname);
    },
    { timeout: 4000 },
  );

  // Approaching a link (hover, focus, or the first touch) starts its chunk early.
  const onIntent = (event) => {
    const target = event.target;
    const link = target && target.closest ? target.closest("a[href]") : null;
    if (!link || link.target || link.hasAttribute("download")) return;
    try {
      const url = new URL(link.href, location.href);
      if (url.origin === location.origin && url.pathname !== location.pathname) {
        preloadRoute(url.pathname);
      }
    } catch {
      /* a malformed href is left to the browser */
    }
  };
  document.addEventListener("pointerover", onIntent, { passive: true });
  document.addEventListener("focusin", onIntent, { passive: true });
  document.addEventListener("touchstart", onIntent, { passive: true });
};
preloadRoute(location.pathname).then(start, start);
