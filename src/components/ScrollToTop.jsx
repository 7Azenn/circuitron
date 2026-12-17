import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const HEADER_OFFSET = 76;

export function scrollToSectionId(sectionId) {
  if (!sectionId || sectionId === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }
  const el = document.getElementById(sectionId);
  if (!el) return false;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
  window.scrollTo({ top, behavior: "smooth" });
  return true;
}

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      let attempts = 0;
      const tryScroll = () => {
        if (scrollToSectionId(id) || attempts >= 16) return;
        attempts += 1;
        timer = setTimeout(tryScroll, 50);
      };
      let timer = setTimeout(tryScroll, 40);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}
