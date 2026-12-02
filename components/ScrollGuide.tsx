"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import "./scroll-guide.css";

const notes: Record<string, string> = {
  journey: "Scroll to follow my journey.",
  top: "Suit up. Let's explore!",
  about: "Meet the engineer behind the helmet.",
  work: "Hover over a project to see it work.",
  skills: "Pick a skill to inspect the toolkit.",
  achievements: "Two milestones in the flight log.",
  contact: "Mission control is one email away.",
  "The problem": "Every mission starts with a question.",
  "Technical approach": "Here's how the pieces fit together.",
  "System architecture": "Trace the request through the system.",
  "Key features": "These are the tools on board.",
  "Technology stack": "A look under the hood.",
};

export function ScrollGuide() {
  const route = usePathname();
  const runner = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const actor = runner.current!;
    const note = bubble.current!;
    const ring = cursor.current!;
    const sections = [...document.querySelectorAll<HTMLElement>("main > section[id], .case-intro, .case-prose section, .case-aside")];
    let frame = 0;
    let timer = 0;
    let previous = scrollY;
    function speak() {
      delete actor.dataset.running;
      const current = sections.filter(el => el.getBoundingClientRect().top <= innerHeight * .47 && el.getBoundingClientRect().bottom > innerHeight * .47).at(0);
      const title = current?.querySelector("h2")?.textContent?.trim() ?? "";
      note.textContent = notes[current?.id || title] || (route.includes("/projects/") ? (title.includes("backend") || title.includes("verification") ? "Check the evidence behind the build." : "You're exploring the " + (route.includes("pausepay") ? "PausePay" : "SpaceIntel") + " mission.") : scrollY < innerHeight ? notes.top : "End of the flight log.");
      actor.dataset.speaking = "true";
    }
    function position() {
      frame = 0;
      const fraction = Math.max(0, Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
      actor.style.transform = "translateX(" + fraction * (document.documentElement.clientWidth - actor.offsetWidth - 24) + "px)";
      actor.dataset.side = fraction > .5 ? "left" : "right";
      if (previous !== scrollY) actor.dataset.direction = scrollY < previous ? "back" : "forward";
      previous = scrollY;
    }
    function scroll() {
      actor.dataset.running = "true";
      delete actor.dataset.speaking;
      if (!frame) frame = requestAnimationFrame(position);
      clearTimeout(timer);
      timer = window.setTimeout(speak, 500);
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") { hide(); return; }
      ring.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
      ring.dataset.visible = "true";
      ring.toggleAttribute("data-target", !!(event.target as Element)?.closest?.("a,button,summary"));
    }
    function hide() { delete ring.dataset.visible; }
    position();
    timer = window.setTimeout(speak, 700);
    const resize = new ResizeObserver(position);
    resize.observe(document.body);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      clearTimeout(timer); cancelAnimationFrame(frame); resize.disconnect(); hide();
      window.removeEventListener("scroll", scroll); window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide); window.removeEventListener("blur", hide);
    };
  }, [route]);
  return <>
    <div ref={cursor} className="orbit-cursor" aria-hidden="true"><i /></div>
    <div ref={runner} className="scroll-astronaut" aria-hidden="true">
      <svg viewBox="0 0 44 50" fill="none">
        <g className="suit-body" stroke="#15303e" strokeWidth="1.7" strokeLinejoin="round">
          <rect x="6" y="21" width="10" height="16" rx="3" fill="#799ba8"/>
          <path className="suit-leg rear" d="m18 34-5 9-6 1 1 4 10-1 7-11" fill="#a7c0c9"/>
          <path className="suit-leg" d="m23 34 3 9 6 1-1 4-10-1-5-12" fill="#eef6f7"/>
          <rect x="13" y="19" width="19" height="18" rx="6" fill="#dae8eb"/>
          <rect x="20" y="25" width="8" height="6" rx="1" fill="#78cbd2"/>
          <path className="suit-arm" d="m16 24 3 8 8-2" stroke="#d8edf1" strokeWidth="5" strokeLinecap="round"/>
          <rect x="11" y="3" width="25" height="22" rx="10" fill="#e9f6f8"/>
          <rect x="18" y="7" width="17" height="13" rx="6" fill="#163446"/>
          <path d="m22 11 5-2" stroke="#b5eff6" strokeLinecap="round"/>
        </g>
      </svg>
      <span ref={bubble} />
    </div>
  </>;
}
