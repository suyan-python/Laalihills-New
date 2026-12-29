import { useEffect } from "react";

const SITE = "https://laalihills.com";

export default function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const url = path === "/" ? `${SITE}/` : `${SITE}${path}`;
    document.title = title;
    const set = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", url);
    set('meta[name="twitter:title"]', "content", title);
    set('meta[name="twitter:description"]', "content", description);
    set('link[rel="canonical"]', "href", url);
  }, [title, description, path]);
}
