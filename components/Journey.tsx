"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./journey.module.css";

const memories = [
  { title: "A borrowed keyboard", place: "My friend's desk", color: "#93e4da", text: "I didn't have a computer of my own. My friend shared theirs, and I kept finding things I wanted to understand. At hackathons, I finally got to ask senior developers how they built them." },
  { title: "Something worth building", place: "Megathon · IIIT Hyderabad", color: "#ffd49a", text: "At Megathon, I built a web app around a real-world problem. That weekend gave me a place to start. I kept entering hackathons, trying unfamiliar tools and learning what each one could do." },
  { title: "My first solo build", place: "Space Shuttle", color: "#adbcff", text: "I was part of a team, but the Space Shuttle website was mine to build from start to finish. Understanding the technology underneath it was the hardest part. Finishing it meant I finally knew how the pieces fit." },
  { title: "A reason to pause", place: "The idea behind PausePay", color: "#ffaeb6", text: "A friend told me a phone call had led to his father's bank account being compromised. I kept thinking about the moment before a UPI payment: what if you could check who was receiving it? That question became PausePay." },
  { title: "What I want to make", place: "The road ahead", color: "#b4efcc", text: "I want to build machines and software that solve problems people actually face. That's the thread from my friend's computer to the projects you'll find here." },
];

function Screen({ x = 0 }: { x?: number }) {
  return <g transform={`translate(${x} 0)`}><rect x="6" y="12" width="65" height="43" rx="3" fill="#668493"/><rect x="11" y="17" width="55" height="32" fill="#132e3b"/><path d="m18 26 5 4-5 4m10 0h15" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M33 55h12v7h10v3H22v-3h11" fill="#617683"/></g>;
}

function Scenery({ index }: { index: number }) {
  return <svg viewBox="0 0 480 170" aria-hidden="true" className={styles.art}>
    <circle cx={395 - index * 21} cy="33" r="18" fill="currentColor" opacity=".72"/>
    <path d="M0 118 72 74l31 18 67-55 70 66 43-34 68 33 52-47 77 51v64H0" fill="#172638"/>
    <path d="m0 140 84-38 64 22 81-42 72 39 60-20 79 28 40-16v57H0" fill="#233748"/>
    <g transform="translate(270 53)">
      {index < 2 && <><Screen/>{index === 1 && <Screen x={74}/>}<path d={index === 0 ? "M0 68h85m-78 0v28m69-28v28" : "M0 68h153m-146 0v28m133-28v28"} stroke="#93a7ac" strokeWidth="5"/></>}
      {index === 2 && <g transform="rotate(32 60 48)"><path d="M50 66 40 84l14-6 8 19 8-23" fill="#edb67e"/><path d="M43 66Q40 32 60 6q24 26 17 60l-16 10Z" fill="#d1dce8"/><circle cx="60" cy="39" r="9" fill="#284860" stroke="currentColor" strokeWidth="3"/><path d="m44 48-15 26 17-6m30-20 13 26-15-6" fill="#798da6"/></g>}
      {index === 3 && <><rect x="26" y="0" width="54" height="90" rx="8" fill="#172333" stroke="#8398a4" strokeWidth="3"/><path d="m53 25 15 5v13q-2 12-15 18-13-6-15-18V30Z" fill="none" stroke="currentColor" strokeWidth="3"/><path d="M53 34v10m0 4v4" stroke="currentColor" strokeWidth="3"/></>}
      {index === 4 && <g stroke="#92a5aa" strokeWidth="8" fill="#162a30"><path d="m13 82 35-45 39 12 20-26" fill="none"/><circle cx="48" cy="37" r="8"/><circle cx="87" cy="49" r="7"/><path d="m103 21 1-11 13-5m-10 18 12 1 9-8" fill="none" stroke="currentColor" strokeWidth="4"/><path d="M0 91h41"/></g>}
    </g>
    <path d="M0 149h480v21H0" fill="#101922"/><path d="M0 149h480" stroke="currentColor" opacity=".55"/>
    <g transform={`translate(${48 + index * 41} 113)`}><g className={styles.walker} stroke="#203442" strokeWidth="2"><path d="M5 21h15v11H5z" fill="#a8bbc3"/><path d="m7 30-4 6m13-6 5 6" stroke="#d6e7e9" strokeWidth="4"/><rect x="2" y="4" width="22" height="19" rx="7" fill="#e0eceb"/><rect x="10" y="8" width="13" height="9" rx="4" fill="#2f5364"/><path d="m13 11 5-1" stroke="currentColor"/></g></g>
  </svg>;
}

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const memory = memories[index];

  function distance() {
    return Math.max(1, section.current!.offsetHeight - stage.current!.offsetHeight);
  }
  function go(next: number) {
    const top = section.current!.getBoundingClientRect().top + scrollY;
    window.scrollTo({ top: top + next * distance() / (memories.length - 1), behavior: "instant" });
  }
  useEffect(() => {
    let frame = 0;
    function measure() {
      frame = 0;
      const progress = -section.current!.getBoundingClientRect().top / distance();
      setIndex(Math.round(Math.max(0, Math.min(1, progress)) * (memories.length - 1)));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(measure); }
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  return <section ref={section} className={styles.journey} id="journey" aria-label="Abhinav's journey">
    <div ref={stage} className={styles.stage}>
      <div className={styles.frame} style={{color:memory.color}}>
        <div className={styles.top}><span>{memory.place}</span><a href="#top">Skip to portfolio ↗</a></div>
        <div className={styles.scene} key={index}><Scenery index={index}/><div className={styles.copy}><h2>{memory.title}</h2><p>{memory.text}</p></div></div>
        <div className={styles.controls}><span><ArrowDown size={14}/> Scroll through my journey</span><div>
          <button aria-label="Previous memory" disabled={index === 0} onClick={()=>go(index-1)}><ArrowLeft/></button>
          {index < memories.length-1 ? <button aria-label="Next memory" onClick={()=>go(index+1)}><ArrowRight/></button> : <a href="#top" aria-label="Continue to portfolio"><ArrowRight/></a>}
        </div></div>
        <div className={styles.progress} aria-hidden="true"><i style={{width: (index+1)*20+"%"}}/></div>
      </div>
    </div>
  </section>;
}
