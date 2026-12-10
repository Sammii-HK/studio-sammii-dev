"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Fades elements marked `data-reveal` up into place as they scroll into view. One observer for the whole
 * page, mounted once in the layout and re-run on each client navigation. Stagger with `style={{ "--i": n }}`.
 *
 * The hidden state lives in globals.css behind `(scripting: enabled)` and `prefers-reduced-motion:
 * no-preference`, so without JavaScript, or with reduced motion, everything is simply there.
 */
export default function ScrollReveal() {
  const pathname = usePathname();
  const fromHistory = useRef(false);

  // The sticky header is the first element in the layout, so Next scrolls a new page to just below it instead of
  // to the top. Start every forward navigation at the top, but leave anchors and back/forward restoration alone.
  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-shown])");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-shown", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    targets.forEach((el) => io.observe(el));
    // A fast jump (End key, an anchor link) can carry a short element past the viewport between frames, so the
    // observer never sees it. Anything already above the fold's bottom edge is shown on the next frame instead.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      targets.forEach((el) => {
        if (!el.hasAttribute("data-shown") && el.getBoundingClientRect().top < window.innerHeight) {
          el.setAttribute("data-shown", "");
          io.unobserve(el);
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return null;
}
