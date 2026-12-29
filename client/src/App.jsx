import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import LegacyRedirect from "./components/layout/LegacyRedirect.jsx";
import HomePage from "./pages/HomePage.jsx";
import usePageMeta from "./hooks/usePageMeta.js";
import { PAGE_META } from "./services/pageMeta.js";

// The home page is the front door and ships in the main bundle. The story and the
// policy pages are split into their own small files, fetched before the first
// render or while a link is approached.
const PAGE_IMPORT = {
  story: () => import("./pages/StoryPage.jsx"),
  help: () => import("./pages/HelpPage.jsx"),
  shipping: () => import("./pages/ShippingPage.jsx"),
  returns: () => import("./pages/ReturnsPage.jsx"),
  privacy: () => import("./pages/PrivacyPage.jsx"),
  terms: () => import("./pages/TermsPage.jsx"),
};
const ROUTE_PAGE = {
  "/our-story": "story",
  "/help": "help",
  "/shipping": "shipping",
  "/returns": "returns",
  "/privacy": "privacy",
  "/terms": "terms",
};
const pageCache = {};
const pagePending = {};

function cleanPath(pathname) {
  return String(pathname || "/").replace(/\/+$/, "") || "/";
}

function loadPage(key) {
  if (pageCache[key]) return Promise.resolve(pageCache[key]);
  if (!pagePending[key]) {
    pagePending[key] = PAGE_IMPORT[key]().then(
      (mod) => {
        pageCache[key] = mod.default;
        delete pagePending[key];
        return mod.default;
      },
      (error) => {
        delete pagePending[key];
        throw error;
      },
    );
  }
  return pagePending[key];
}

// Called before hydration: the route's chunk is in memory, so the first render
// matches the prerendered HTML without Suspense markers or a fallback flash.
export function preloadRoute(pathname) {
  const key = ROUTE_PAGE[cleanPath(pathname)];
  return key ? loadPage(key) : Promise.resolve(null);
}

// Warm the remaining pages when the browser is idle, unless data saving is on.
export function preloadOtherPages(current) {
  const here = ROUTE_PAGE[cleanPath(current)];
  for (const key of Object.keys(PAGE_IMPORT)) {
    if (key !== here) loadPage(key).catch(() => {});
  }
}

// No Suspense boundary here: react-snap captures HTML rendered by the client,
// which carries no Suspense markers, so hydration needs the page to render
// synchronously once its chunk is loaded.
function Page({ pageKey }) {
  const [Comp, setComp] = useState(() => pageCache[pageKey] || null);
  useEffect(() => {
    if (pageCache[pageKey]) {
      setComp(() => pageCache[pageKey]);
      return;
    }
    let live = true;
    loadPage(pageKey).then(
      (loaded) => {
        if (live) setComp(() => loaded);
      },
      () => {},
    );
    return () => {
      live = false;
    };
  }, [pageKey]);
  if (Comp) return <Comp />;
  return <main id="main" className="page" aria-busy="true" />;
}

function InfoPage({ page, pageKey }) {
  return (
    <AppLayout home={false} page={page}>
      <Page pageKey={pageKey} />
    </AppLayout>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const path = cleanPath(pathname);
  const meta = PAGE_META[path] || PAGE_META["/"];
  usePageMeta({ ...meta, path });

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/our-story" element={<InfoPage page="story" pageKey="story" />} />
      <Route path="/help" element={<InfoPage page="help" pageKey="help" />} />
      <Route path="/shipping" element={<InfoPage page="shipping" pageKey="shipping" />} />
      <Route path="/returns" element={<InfoPage page="returns" pageKey="returns" />} />
      <Route path="/privacy" element={<InfoPage page="privacy" pageKey="privacy" />} />
      <Route path="/terms" element={<InfoPage page="terms" pageKey="terms" />} />
      <Route path="*" element={<LegacyRedirect />} />
    </Routes>
  );
}
