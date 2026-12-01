"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function Starfield() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let last = 0;
    let elapsed = 0;
    const stars = Array.from({ length: 95 }, (_, index) => ({
      x: ((index * 127.73 + 19) % 997) / 997,
      y: ((index * 79.37 + 43) % 991) / 991,
      radius: index % 9 === 0 ? 1.4 : 0.65,
      alpha: 0.2 + (index % 7) * 0.09,
    }));
    function draw(time: number) {
      const ctx = context!;
      const moving = !paused && !preference.matches && !document.hidden;
      const delta = last ? Math.min(time - last, 50) : 0;
      last = time;
      if (moving) elapsed += delta;
      ctx.clearRect(0, 0, width, height);
      for (const star of stars) {
        const y = (star.y * height + elapsed * 0.003 * star.radius) % height;
        ctx.fillStyle = "rgba(207,226,255," + star.alpha + ")";
        ctx.beginPath();
        ctx.arc(star.x * width, y, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      // Staggered shooting stars have long quiet intervals between crossings.
      if (moving) {
        for (let index = 0; index < 2; index++) {
          const phase = ((elapsed + index * 4300) % 11000) / 1600;
          if (phase > 1) continue;
          const x = width * (0.25 + index * 0.5) - phase * 270;
          const y = -50 + phase * 380;
          const trail = ctx.createLinearGradient(x + 80, y - 105, x, y);
          trail.addColorStop(0, "rgba(133,207,255,0)");
          trail.addColorStop(1, "rgba(212,242,255,0.8)");
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x + 80, y - 105);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
      }
      if (moving) frame = requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = 0;
      draw(performance.now());
    }
    function resize() {
      width = innerWidth;
      height = innerHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      element!.width = width * ratio;
      element!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    }
    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", restart);
    preference.addEventListener("change", restart);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", restart);
      preference.removeEventListener("change", restart);
    };
  }, [paused]);

  return (
    <>
      <canvas ref={canvas} className="starfield" aria-hidden="true" />
      <button
        type="button"
        className="starfield-toggle"
        aria-label={
          paused ? "Play starfield animation" : "Pause starfield animation"
        }
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={13} /> : <Pause size={13} />}
        <span>{paused ? "Stars paused" : "Star motion"}</span>
      </button>
    </>
  );
}
