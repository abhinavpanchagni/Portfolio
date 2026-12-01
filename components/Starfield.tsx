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
      for (let index = 0; index < 95; index++) {
        const x = (((index * 127.73 + 19) % 997) / 997) * width;
        const y = (((index * 79.37 + 43) % 991) / 991) * height;
        context!.fillStyle = "rgba(207,226,255," + (0.2 + (index % 7) * 0.09) + ")";
        for (const offset of [0, height]) {
          context!.beginPath();
          context!.arc(x, y + offset, index % 9 === 0 ? 1.4 : 0.65, 0, Math.PI * 2);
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
    </div>
  );
}
