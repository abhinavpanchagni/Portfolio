"use client";

import { useEffect, useRef } from "react";
import { Braces, Cpu, GraduationCap, MapPin, Radar } from "lucide-react";
import { profile } from "@/data/portfolio";

const orbitDetails = [
  {
    icon: MapPin,
    label: "Earth coordinates",
    value: profile.location,
    href: "#about",
  },
  {
    icon: Braces,
    label: "Building with",
    value: "Python + FastAPI",
    href: "#skills",
  },
  {
    icon: Cpu,
    label: "Exploring",
    value: "AI & retrieval systems",
    href: "#work",
  },
  {
    icon: GraduationCap,
    label: "Currently",
    value: "CSE student · BVRIT",
    href: "#education",
  },
];

export function OrbitalHero() {
  const scene = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function track(event: PointerEvent) {
      if (event.pointerType !== "mouse" || preference.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!head.current) return;
        const rect = head.current.getBoundingClientRect();
        const x = Math.max(
          -1,
          Math.min(1, (event.clientX - rect.left - rect.width / 2) / 400),
        );
        const y = Math.max(
          -1,
          Math.min(1, (event.clientY - rect.top - rect.height / 2) / 350),
        );
        scene.current?.style.setProperty("--look-x", String(x));
        scene.current?.style.setProperty("--look-y", String(y));
      });
    }
    function reset() {
      scene.current?.style.setProperty("--look-x", "0");
      scene.current?.style.setProperty("--look-y", "0");
    }
    window.addEventListener("pointermove", track, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    preference.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", track);
      document.documentElement.removeEventListener("pointerleave", reset);
      preference.removeEventListener("change", reset);
    };
  }, []);
  return (
    <div className="orbital-scene" ref={scene}>
      <div className="orbit-rings" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="orbital-satellite" />
      </div>
      <div
        className="astronaut"
        role="img"
        aria-label="Friendly astronaut character whose face follows your pointer"
      >
        <div className="astronaut-leg leg-left" />
        <div className="astronaut-leg leg-right" />
        <span className="astronaut-arm arm-left" />
        <span className="astronaut-arm arm-right" />
        <div className="helmet" ref={head}>
          <span className="helmet-ear ear-left" />
          <span className="helmet-ear ear-right" />
          <div className="helmet-glass">
            <div className="astronaut-face">
              <span className="hair" />
              <span className="eye eye-left" />
              <span className="eye eye-right" />
              <span className="nose" />
              <span className="smile" />
              <span className="cheek cheek-left" />
              <span className="cheek cheek-right" />
            </div>
            <span className="glass-reflection" />
          </div>
          <div className="helmet-base">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="astronaut-shadow" />
      </div>
      {orbitDetails.map(({ icon: Icon, label, value, href }, index) => (
        <a
          className={"orbit-detail orbit-detail-" + index}
          key={label}
          href={href}
        >
          <Icon />
          <span>
            <small>{label}</small>
            <strong>{value}</strong>
          </span>
          <span className="orbit-point" aria-hidden="true" />
        </a>
      ))}
      <div className="astronaut-name">
        <Radar size={14} />
        <span>
          {profile.shortName.toUpperCase()}
          <small>CURIOUS MIND. BUILDER AT HEART.</small>
        </span>
      </div>
      <span className="pointer-note">Move your cursor. Say hello.</span>
    </div>
  );
}
