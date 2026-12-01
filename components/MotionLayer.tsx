"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function MotionLayer() {
  const route = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function enhance() {
      if (preference.matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          if (el.getBoundingClientRect().top <= window.innerHeight) return;
          gsap.from(el, {
            y: 20,
            opacity: 1,
            duration: 0.58,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: { trigger: el, start: "top 96%", once: true },
          });
        });
        gsap.utils.toArray<HTMLElement>(".demo-image img").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -2 },
            {
              yPercent: 2,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                scrub: true,
                start: "top bottom",
                end: "bottom top",
              },
            },
          );
        });
      });
      cleanup = () => media.revert();
    }
    const start = () => void enhance();
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      disposed = true;
      cleanup?.();
    };
  }, [route]);
  return null;
}
