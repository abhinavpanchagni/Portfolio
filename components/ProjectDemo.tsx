"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Activity, BookOpen, Check, FileText, Fingerprint, Library, Link2, MessageCircle,
  MousePointer2, Orbit, Radio, ShieldAlert, ShieldCheck, Signal, Sparkles,
} from "lucide-react";
import type { Project } from "@/data/projects";
import styles from "./project-demo.module.css";

function ResearchWorkspace({ step, question }: { step: number; question: string }) {
  const ranked = step >= 2;
  return (
    <span className={styles.workspace}>
      <span className={styles.library}>
        <span className={styles.label}><Library /> Mission library</span>
        <span className={styles.cover}><span>Orbiter handbook</span></span>
        <span className={styles.sources} data-ranked={ranked} data-found={step >= 1}>
          <span className={styles.paper}><FileText /><span>Orbit design<small>Flight dynamics</small></span></span>
          <span className={styles.paper}><FileText /><span>Solar arrays<small>Power systems · §2</small></span></span>
        </span>
      </span>
      <span className={styles.chat}>
        <span className={styles.label}><Radio /> Research console</span>
        <span className={styles.question} data-enter={step === 0}>{question}</span>
        <span className={styles.answer}>
          <span className={styles.answerTitle}><Sparkles /> SpaceIntel</span>
          {step >= 3 ? (
            <span className={styles.stream}>
              <span>The orbiter draws power </span><span>from its solar array.</span>
            </span>
          ) : (
            <span className={styles.pending} data-working={step >= 0}>
              <span className={styles.lines}><i /><i /><i /></span>
              {step < 0 ? "Ready for a question" : step === 0 ? "Reading question" : ranked ? "Passage selected" : "Searching mission notes"}
            </span>
          )}
          {step >= 4 && <span className={styles.citation}><BookOpen /> Orbiter handbook · §2</span>}
        </span>
      </span>
    </span>
  );
}

const signalHeights = [18, 26, 22, 34, 25, 41, 30, 46, 40, 65, 52, 76, 61, 85, 66, 95];

function PaymentWorkspace({ step }: { step: number }) {
  const matched = step >= 1;
  const assessed = step >= 2;
  const flagged = step >= 3;
  return (
    <span className={styles.paymentDesk}>
      <span className={styles.phone}>
        <span className={styles.speaker} />
        <span className={styles.phoneHeader}><Fingerprint /> Wallet</span>
        <span className={styles.payee}>To a new recipient</span>
        <strong className={styles.amount}>₹2,400</strong>
        <span className={styles.message} data-arrived={matched}>
          <span><MessageCircle /> Messages</span>
          {matched ? "Please send ₹2,400 now." : "1 recent message"}
        </span>
        <span className={styles.paymentState} data-alert={flagged}>
          {flagged ? <ShieldAlert /> : <ShieldCheck />}
          {flagged ? "Review before paying" : "Payment request"}
        </span>
      </span>
      <span className={styles.monitor}>
        <span className={styles.label}><Activity /> Risk monitor</span>
        <span className={styles.meter} data-assessed={assessed}>
          {signalHeights.map((height, i) => <i key={i} style={{ height: height + "%", transitionDelay: i * 24 + "ms" }} />)}
        </span>
        <span className={styles.evidence} data-lit={matched}><Link2 /><span>Payee match<small>{matched ? "Found in message" : "Awaiting context"}</small></span></span>
        <span className={styles.evidence} data-lit={assessed}><Signal /><span>Urgency signal<small>{assessed ? "Immediate payment" : "Awaiting analysis"}</small></span></span>
        <span className={styles.verdict} data-alert={flagged}>
          {flagged ? <ShieldAlert /> : <Fingerprint />}
          {flagged ? "Flagged for review" : "Context analysis"}
        </span>
      </span>
    </span>
  );
}

export function ProjectDemo({ project }: { project: Project }) {
  const [step, setStep] = useState(-1);
  const preview = useRef<HTMLElement>(null);
  const captionId = useId();
  const space = project.slug === "spaceintel";
  const { stages } = project.demo;
  const last = stages.length - 1;

  useEffect(() => {
    // The pointer may already be inside the server-rendered preview at hydration.
    const frame = requestAnimationFrame(() => {
      if (matchMedia("(any-hover: hover)").matches && preview.current?.matches(":hover")) {
        setStep(current => Math.max(current, 0));
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (step < 0 || step >= last) return;
    const timer = window.setTimeout(() => setStep(step + 1), 1250);
    return () => window.clearTimeout(timer);
  }, [step, last]);

  return (
    <figure
      ref={preview}
      className={styles.preview}
      data-project={project.slug}
      role="group"
      aria-label={project.name + " illustrative workflow"}
      onPointerEnter={(event) => { if (event.pointerType !== "touch") setStep(0); }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch" && !event.currentTarget.querySelector(":focus-visible")) setStep(-1);
      }}
    >
      <button
        type="button"
        className={styles.surface}
        aria-label={`Preview ${project.name} workflow`}
        aria-describedby={captionId}
        onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setStep(0); }}
        onBlur={() => setStep(-1)}
        onClick={() => setStep(0)}
        onKeyDown={(event) => { if (event.key === "Escape") setStep(-1); }}
      >
        <span className={styles.chrome}>
          <span className={styles.appName}>{space ? <Orbit /> : <ShieldCheck />}{project.name}</span>
          <span className={styles.sample}>Illustrative preview</span>
        </span>
        {space ? <ResearchWorkspace step={step} question={project.demo.example} /> : <PaymentWorkspace step={step} />}
      </button>
      <figcaption id={captionId} className={styles.caption}>
        <span>
          {step < 0 ? <MousePointer2 /> : step === last ? <Check /> : <Activity />}
          {step < 0 ? <><span className={styles.hoverHint}>Hover to watch</span><span className={styles.tapHint}>Tap to watch</span></> : stages[step].name}
        </span>
        <span className={styles.progress} aria-hidden="true">
          {stages.map((stage, index) => <i key={stage.name} data-filled={step >= index} />)}
        </span>
        <span className="sr-only">{project.summary} {stages[last].text}</span>
      </figcaption>
    </figure>
  );
}
