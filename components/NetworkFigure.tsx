"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import styles from "./network-figure.module.css";

const interactiveMedia =
  "(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export default function NetworkFigure() {
  const artwork = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  function resetPosition() {
    artwork.current?.style.removeProperty("--field-x");
    artwork.current?.style.removeProperty("--field-y");
  }

  function moveField(event: PointerEvent<HTMLElement>) {
    if (
      paused ||
      !artwork.current ||
      !window.matchMedia(interactiveMedia).matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    artwork.current.style.setProperty("--field-x", `${x * 15}px`);
    artwork.current.style.setProperty("--field-y", `${y * 12}px`);
  }

  return (
    <figure
      className={styles.figure}
      data-paused={paused}
      onPointerMove={moveField}
      onPointerLeave={resetPosition}
    >
      <div className={styles.frame}>
        <div ref={artwork} className={styles.parallax}>
          <Image
            className={styles.art}
            src="/art/neural-field.webp"
            alt="A cobalt trefoil made of interconnected nodes and filaments"
            width={640}
            height={500}
            loading="eager"
            unoptimized
          />
          <svg
            className={styles.traces}
            aria-hidden="true"
            viewBox="0 0 640 500"
            fill="none"
          >
            <g className={styles.leads}>
              <path d="M24 166h37l45-45h28M462 317h43l34 34h76" />
              <circle cx="134" cy="121" r="2.5" />
              <circle cx="462" cy="317" r="2.5" />
            </g>
            <g className={styles.signals} pathLength={1}>
              <path d="M24 166h37l45-45h28" pathLength={100} />
              <path d="M462 317h43l34 34h76" pathLength={100} />
            </g>
            <g className={styles.labels}>
              <text x="24" y="158">
                INPUT
              </text>
              <text x="615" y="342" textAnchor="end">
                OUTPUT
              </text>
            </g>
          </svg>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.captionText}>
          <svg
            width="20"
            height="15"
            viewBox="0 0 20 15"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M1 9h3l2.4-5.8 3.5 10.1 3-11.2 2.3 6.9H19"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          Neural field
        </span>
        <button
          type="button"
          className={styles.control}
          aria-label={
            paused
              ? "Play neural field animation"
              : "Pause neural field animation"
          }
          title={paused ? "Play animation" : "Pause animation"}
          onClick={() => {
            resetPosition();
            setPaused(!paused);
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            {paused ? (
              <path d="m5 3 8 5-8 5z" />
            ) : (
              <path d="M4.5 3.2H7v9.6H4.5zm4.5 0h2.5v9.6H9z" />
            )}
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
