"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Activity,
  Pause,
  Play,
  RotateCcw,
  ScanLine,
  Telescope,
} from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectDemo({ project }: { project: Project }) {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const space = project.slug === "spaceintel";
  const { stages } = project.demo;
  const last = stages.length - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step < last) setStep(step + 1);
      if (step >= last - 1) setPlaying(false);
    }, 1750);
    return () => clearTimeout(timer);
  }, [playing, step, last]);
  function toggle() {
    if (!started || step === last) setStep(0);
    setStarted(true);
    setPlaying(!playing);
  }
  return (
    <div
      className={"demo " + (space ? "space-demo" : "pay-demo")}
      role="group"
      aria-label={project.name + " illustrative workflow"}
    >
      <div className="demo-bar">
        <span>
          {space ? <Telescope /> : <ScanLine />}
          {project.demo.title}
        </span>
        <small>Illustrative demo</small>
      </div>
      <div className={"demo-image" + (playing ? " running" : "")}>
        <Image
          src={"/art/" + project.slug + ".svg"}
          alt={
            space
              ? "Technical drawing of an orbiting research satellite"
              : "Fingerprint traced in mint-green contour lines"
          }
          width={640}
          height={300}
          unoptimized
        />
        <span className="corner tl" />
        <span className="corner br" />
      </div>
      <div className="demo-panel">
        <div className="stage-buttons" aria-label="Workflow stages">
          {stages.map((stage, index) => (
            <button
              type="button"
              key={stage.name}
              aria-pressed={step === index}
              onClick={() => {
                setStep(index);
                setStarted(true);
                setPlaying(false);
              }}
            >
              <i />
              {stage.name}
            </button>
          ))}
        </div>
        <p className="demo-readout" aria-live={playing ? "off" : "polite"}>
          {started ? stages[step].text : project.demo.example}
        </p>
        <div className="demo-controls">
          <button className="demo-play" onClick={toggle}>
            {playing ? <Pause /> : step === last ? <RotateCcw /> : <Play />}
            {playing
              ? "Pause"
              : step === last
                ? "Replay"
                : started
                  ? "Continue"
                  : project.demo.action}
          </button>
          <span className="demo-counter">
            <Activity size={14} /> {String(step + 1).padStart(2, "0")} /{" "}
            {String(stages.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </div>
  );
}
