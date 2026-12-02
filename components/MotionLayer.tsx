"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const targets = [
  "[data-reveal]", ".about > div:first-child", "#work-title", "#skills-title",
  "#award-title", ".repository-heading", "#skills article", ".contact-intro",
  ".case-prose section", ".case-aside", ".next-project", ".footer",
].join(",");

export function MotionLayer() {
  const route = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(document.querySelectorAll<HTMLElement>(targets));
    let observer: IntersectionObserver | undefined;

    function reset() {
      observer?.disconnect();
      for (const el of elements) delete el.dataset.scrollReveal;
    }

    function setup() {
      reset();
      if (preference.matches || !("IntersectionObserver" in window)) return;
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.dataset.scrollReveal = "visible";
          observer?.unobserve(el);
        }
      });
      for (const el of elements) {
        if (el.getBoundingClientRect().top < innerHeight) continue;
        el.dataset.scrollReveal = "waiting";
        observer.observe(el);
      }
    }

    setup();
    preference.addEventListener("change", setup);
    return () => {
      preference.removeEventListener("change", setup);
      reset();
    };
  }, [route]);
  return null;
}
