"use client";

import { ArrowDownRight } from "lucide-react";
import { animate } from "framer-motion/dom/mini";
import { useRef, type PointerEvent } from "react";

export function MagneticLink() {
  const animation = useRef<ReturnType<typeof animate> | null>(null);
  function move(event: PointerEvent<HTMLAnchorElement>, reset = false) {
    if (event.pointerType !== "mouse" || !matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = reset ? 0 : (event.clientX - rect.left - rect.width / 2) * 0.055;
    const y = reset ? 0 : (event.clientY - rect.top - rect.height / 2) * 0.08;
    animation.current?.stop();
    animation.current = animate(event.currentTarget, { transform: "translate(" + x + "px," + y + "px)" }, { duration: 0.25, ease: "easeOut" });
  }
  return <a href="#work" className="button primary" onPointerMove={event => move(event)} onPointerLeave={event => move(event, true)}>Explore my work <ArrowDownRight size={18}/></a>;
}
