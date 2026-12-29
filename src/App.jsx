import { useEffect } from "react";
import {
  HomeFooter,
  HomeHeader,
  IconSprite,
  InfoFooter,
  InfoHeader,
} from "./components/SiteChrome.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import ReturnsPage from "./pages/ReturnsPage.jsx";
import ShippingPage from "./pages/ShippingPage.jsx";
import StoryPage from "./pages/StoryPage.jsx";
import TermsPage from "./pages/TermsPage.jsx";

const pages = {
  "/": {
    Component: HomePage,
    home: true,
    title: "Laali Hills · Best brews from the higher belts",
    description:
      "Small lots of coffee and tea from Nepal's higher belts, picked by hand, mostly by the women of the hills.",
  },
  "/index.html": {
    Component: HomePage,
    home: true,
    title: "Laali Hills · Best brews from the higher belts",
    description:
      "Small lots of coffee and tea from Nepal's higher belts, picked by hand, mostly by the women of the hills.",
  },
  "/our-story.html": {
    Component: StoryPage,
    title: "Our story · Laali Hills",
    description:
      "A story about Nepal's higher hills and the people who work them, most of them women.",
  },
  "/help.html": {
    Component: HelpPage,
    title: "Help and contact · Laali Hills",
    description:
      "Write to Laali Hills, or find a quick answer about our coffee, tea, gifts, delivery and The Seven.",
  },
  "/shipping.html": {
    Component: ShippingPage,
    title: "Shipping · Laali Hills",
    description: "Delivery areas, prices and timings for Laali Hills orders.",
  },
  "/returns.html": {
    Component: ReturnsPage,
    title: "Returns · Laali Hills",
    description: "How to contact Laali Hills about an order or return.",
  },
  "/privacy.html": {
    Component: PrivacyPage,
    title: "Privacy · Laali Hills",
    description:
      "What Laali Hills collects when you order, why, and what we never do with it.",
  },
  "/terms.html": {
    Component: TermsPage,
    title: "Terms · Laali Hills",
    description: "Terms for ordering from Laali Hills.",
  },
};

function loadScript(source) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Could not load ${source}`));
    document.body.append(script);
  });
}

export default function App() {
  const page = pages[window.location.pathname] || pages["/"];
  const { Component, home = false } = page;
  const infoPage =
    Component === StoryPage ? "story" : Component === HelpPage ? "help" : "";

  useEffect(() => {
    document.body.id = "top";
    document.title = page.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = page.description;

    if (home) {
      const bar = document.getElementById("bar");
      try {
        bar.hidden =
          Date.now() > new Date(2027, 0, 15, 23, 59).getTime() ||
          Boolean(localStorage.getItem("lh-bar-2026"));
      } catch {
        bar.hidden = true;
      }
    }

    const initialize = async () => {
      await loadScript("/site.js");
      if (home) await loadScript("/app.js");
    };
    initialize().catch((error) =>
      console.error("Laali Hills page scripts failed to load.", error),
    );
  }, [home, page]);

  return (
    <>
      <IconSprite />
      {home ? <HomeHeader /> : <InfoHeader page={infoPage} />}
      <Component />
      {home ? <HomeFooter /> : <InfoFooter page={infoPage} />}
    </>
  );
}
