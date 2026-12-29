import { useEffect } from "react";

export default function usePageMeta({ title, description, path }) {
  useEffect(() => {
    document.title = title;
    const set = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:url"]', "content", `https://laalihills.com${path}`);
  }, [title, description, path]);
}
