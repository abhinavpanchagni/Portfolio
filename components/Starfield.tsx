"use client";

import { useEffect, useRef } from "react";

export function Starfield() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;
    function draw() {
      const width = innerWidth;
      const height = innerHeight;
      const ratio = Math.min(devicePixelRatio, 1.5);
      element!.width = width * ratio;
      element!.height = height * 2 * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(360, Math.max(95, Math.round(width * height / 4300)));
      let seed = 714;
      function random() {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        return seed / 4294967296;
      }
      for (let index = 0; index < count; index++) {
        const x = random() * width;
        const y = random() * height;
        const radius = 0.55 + random() ** 2 * 1.1;
        context!.fillStyle = "rgba(207,232,255," + (0.38 + random() * 0.53) + ")";
        for (const offset of [0, height]) {
          context!.beginPath();
          context!.arc(x, y + offset, radius, 0, Math.PI * 2);
          context!.fill();
        }
      }
    }
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, []);

  return (
    <div className="starfield-layer" aria-hidden="true">
      <canvas ref={canvas} className="starfield" />
      <span className="shooting-star shooting-star-one" />
      <span className="shooting-star shooting-star-two" />
      <span className="shooting-star shooting-star-three" />
    </div>
  );
}
