"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./journey.module.css";

const acts = [
  { place:"The unlit pass", title:"A light on the road", question:"Who are you, traveler? The beacon has gone dark, and there are still people on the mountain.", answer:"Abhinav. I don't know this road. But if your lamp can get us to the tower, I'll take a look.", action:"The keeper lifts her lantern. Far above them, a dead tower cuts a hole in the stars." },
  { place:"The gatehouse", title:"A borrowed spark", question:"One lamp, two travelers. Which of us should carry it?", answer:"You hold it while I work the latch. My friend shared a computer when I didn't have one. Everything I learned began because someone made room beside them.", action:"In the borrowed light, a second latch appears. The iron gate swings open." },
  { place:"The broken crossing", title:"Build for the crossing", question:"The bridge is gone. What good is a builder without a workshop?", answer:"At Megathon in IIIT Hyderabad, I built a web app for a real problem. Other hackathons and senior developers taught me to look at what's already there. Hold the rope. Those old planks will carry us.", action:"The last plank settles. Across the ravine, the beacon door stands ajar." },
  { place:"The clockwork tower", title:"Inside the mechanism", question:"The lens won't turn. Can you mend a machine you've never opened?", answer:"When I built the Space Shuttle website, I had teammates, but the whole site was my responsibility. I had to understand what ran underneath it. Turn that wheel slowly. Let's see where the motion stops.", action:"One pin slips back into place. Brass gears turn, and the lens faces the valley." },
  { place:"The false signal", title:"Before we send the light", question:"A light below is calling us. Shall we aim the beacon there?", answer:"Wait. A friend's father lost control of his bank account after a phone call. That's where PausePay began: before a UPI payment goes through, who is really receiving it? Let's check who sent that signal.", action:"The keeper shields her lamp. The false light repeats blindly. From the mountain path comes the answering signal they were waiting for." },
  { place:"The beacon", title:"A way home", question:"You could send your name across the whole sky. What shall the beacon say?", answer:"Show them the safe path. That's what I want to build in the real world, too: machines and software that help someone solve the problem in front of them.", action:"One by one, the travelers' lamps turn toward home." },
];

function Traveler({ keeper = false }: { keeper?: boolean }) {
  return <g transform={keeper ? "translate(360 205) scale(-1 1)" : "translate(195 203)"}>
    <ellipse cx="4" cy="93" rx="30" ry="5" fill="#060b12" opacity=".7"/>
    <path d="M-12 57l3 32-7 5h14l6-33 7 29-3 4h17l-6-7-2-33" fill="#172433"/>
    <path d="M-9 23Q-18 29-20 42l-13 36q22-4 34 0l22-6-9-37-12-12" fill={keeper?"url(#keeper-cloak)":"url(#road-coat)"} stroke="#9b9988" strokeWidth=".7"/>
    <path d="m-10 34-8 33 14-9m5-29 7 38" fill="none" stroke="#adc3c2" opacity=".38"/>
    <path d="M-7 24l2-9 14 1 2 12" fill="#ad795c"/>
    <path d="M-10 6q0-17 16-14 12 1 12 14l4 7-5 1q-1 12-12 10L-7 16Z" fill="#d6a47c"/>
    <path d="m9 4 6-.7m-3 12 4-.6" fill="none" stroke="#755445" strokeWidth=".9"/><circle cx="13" cy="7" r="1" fill="#302c30"/>
    {keeper ? <path d="M-15 17Q-17-17 8-18l18 20-15-3-13 12 1 17Z" fill="#654939" stroke="#c29b66"/> :
    <><path d="M-11 14q-6-6-2-15-2-9 7-10 6-10 17-5 9-4 13 7l-5 8-6-4-8 5-7-1-3 15Z" fill="#18222c"/><path d="M5 6h13l-1 6H9L7 7l-9-2" fill="none" stroke="#3c3937" strokeWidth="1.6"/></>}
    <path d="m-10 24 20 1 5 6-20 5-9-7Z" fill={keeper?"#c0a078":"#51aaa4"}/>
    <path d="m7 33 13 15 14-7" stroke={keeper?"#7a6551":"#446574"} strokeWidth="8" fill="none" strokeLinecap="round"/>
    <path d="m-20 69 19 3 18-5m-12-34-9 28" fill="none" stroke={keeper?"#b69a6e":"#92a8a6"} strokeWidth=".9"/><path d="m-10 55 11 2-1 8-10-2Z" fill="#614b3d" stroke="#ab926d" strokeWidth=".65"/>
    <circle cx="35" cy="40" r="3.7" fill="#d7ab85"/>
    {keeper && <g><circle cx="38" cy="58" r="56" fill="url(#lamp-light)" className={styles.flame}/><path d="m33 50 4-10 5 10" fill="none" stroke="#ddc6a2"/><path d="m30 51 15 0-2 15H33Z" fill="#ffca72" stroke="#ad8460" strokeWidth="2"/><path d="M37 53h2v11h-2" fill="#fff5c9"/></g>}
  </g>;
}

function Valley({ index }: { index:number }) {
  return <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true" className={styles.land}>
    <defs>
      <linearGradient id="road-coat"><stop stopColor="#18273b"/><stop offset="1" stopColor="#507a84"/></linearGradient>
      <linearGradient id="keeper-cloak"><stop stopColor="#302c39"/><stop offset="1" stopColor="#a17d54"/></linearGradient>
      <radialGradient id="lamp-light"><stop stopColor="#fff0a9" stopOpacity=".78"/><stop offset=".25" stopColor="#ffc579" stopOpacity=".35"/><stop offset="1" stopColor="#ef9b58" stopOpacity="0"/></radialGradient>
      <g id="fir"><path d="m0 0-8 20h4l-10 17h7l-11 20h15v9h5v-9h15L8 37h6L4 20h5Z"/></g>
    </defs>
    <path d="M-400 236 22 165l54 19 79-69 50 42 62-82 65 75 39-24 66 48 88-66 86 74 280 30v130H-400" fill="#243447"/>
    <path d="m228 126 39-51 44 51-36-29-6 13-9-9Z" fill="#687685" opacity=".55"/>
    <path d="M-400 245Q-40 153 96 214T382 183t540 50v100H-400" fill="#182e37"/>
    <g fill="#111f29"><path d="M370 192v-50h-4l12-18 12 18h-4v50Zm-5-16h34v18h-34Z"/><path d="M392 193v-33l5-9 5 9v33Z"/></g>
    <circle cx="378" cy="146" r={index===5?28:3} fill={index===5?"url(#lamp-light)":"#354450"}/>
    <g fill="#101f28">{Array.from({length:39},(_,i)=><use key={i} href="#fir" transform={`translate(${i*21-115} ${175+(i*37)%23}) scale(${.52+(i%4)*.13})`}/>)}</g>
    <path d="M-400 306Q-80 243 105 266t232-9 245-5 351 52v80H-400" fill="#142329"/>
    <path d="M-300 330q330-81 527-43t633 12v42H-300" fill="#243031"/>
    <path d="M-100 330q280-65 432-30t350 11" stroke="#a09b76" strokeWidth="2" opacity=".25" fill="none"/>
    <g transform="translate(282 236)" stroke="#a68e68" fill="#29353c" strokeWidth="2">
      {index===1 && <path d="M-23 34V4q0-27 22-32Q22-24 22 4v30h-7V3Q13-14-1-19-15-12-16 4v30Z"/>}
      {index===2 && <g><path d="m-34 27 68-9m-68-6q38 12 68-8m-67 0v24m66-30v25" fill="none"/><path d="m-25 24 3 5m8-7 3 5m8-7 3 5m8-7 3 5m8-7 3 5"/></g>}
      {index===3 && <g><circle r="17"/><circle r="6"/><path d="M0-18v12m0 12v12M-18 0h12m12 0h12"/><circle cx="25" cy="12" r="10"/></g>}
      {index===4 && <g fill="url(#lamp-light)" stroke="none"><circle cx="95" cy="-56" r="10"/><circle cx="58" cy="-42" r="7"/></g>}
    </g>
    <Traveler/><g className={styles.keeper}><Traveler keeper/></g>
    <g fill="#10191e"><use href="#fir" transform="translate(30 128) scale(2.4)"/><use href="#fir" transform="translate(523 153) scale(2.1)"/></g>
  </svg>;
}

export function Journey() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index,setIndex] = useState(0);
  const [spoken,setSpoken] = useState(-1);
  const [opening,setOpening] = useState(true);
  const act = acts[index];
  function travel() {return Math.max(1,section.current!.offsetHeight-stage.current!.offsetHeight);}
  function go(i:number) {
    window.scrollTo({top:scrollY+section.current!.getBoundingClientRect().top+travel()*i/acts.length,behavior:"instant"});
  }
  useEffect(()=>{
    let frame=0;
    function measure(){
      frame=0;
      const progress=Math.max(0,-section.current!.getBoundingClientRect().top/travel());
      const next=Math.min(acts.length-1,Math.floor(progress*acts.length+.005));
      setIndex(next);
      if(next>0)setOpening(false);
      const fade=Math.max(0,Math.min(1,(progress*acts.length-5.45)/.55));
      stage.current!.style.opacity=String(1-fade*fade*(3-2*fade));
      section.current!.dataset.active=String(progress<.999);
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(measure);}
    measure();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);
    return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);};
  },[]);
  useEffect(()=>{
    const timer=window.setTimeout(()=>setSpoken(index),index===0 && opening?7100:1300);
    return ()=>window.clearTimeout(timer);
  },[index,opening]);
  function finish(){
    if(!stage.current || section.current?.dataset.active!=="true")return;
    const curtain=stage.current;
    if(curtain.dataset.closing)return;
    curtain.dataset.closing="true";
    go(acts.length);
    const transition=curtain.animate([{opacity:1},{opacity:0}],{
      duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:950,
      easing:"ease-in-out",
    });
    transition.onfinish=()=>{delete curtain.dataset.closing;};

  }
  useEffect(()=>{
    if(index!==acts.length-1)return;
    const timer=window.setTimeout(finish,16000);
    return ()=>window.clearTimeout(timer);
  },[index]);
  return <section ref={section} className={styles.journey} id="journey" aria-label="Abhinav's journey" data-active="true" data-opening={opening && index===0}>
    <div ref={stage} className={styles.stage}>
      <div className={styles.sky} aria-hidden="true"/>
      <div className={styles.stars} aria-hidden="true">{Array.from({length:66},(_,i)=><i key={i} style={{left:(i*67.7)%100+"%",top:(i*19.3)%72+"%",animationDelay:(1.95+i*.032)+"s"}}/>)}</div>
      <div className={styles.world} style={{transform:`scale(${1+index*.014}) translateX(${-index*.35}%)`}}><Valley index={index}/></div>
      <div className={styles.subtitle} key={index}>
        <p className={styles.place}>{act.place}</p><h2>{act.title}</h2>
        <div className={styles.line}><b>Lantern keeper</b><p>{act.question}</p></div>
        <div className={styles.reply} data-ready={spoken===index}><b>Abhinav</b><p>{act.answer}</p></div>
        <p className={styles.action}>{act.action}</p>
        <nav aria-label="Journey controls"><button disabled={!index} aria-label="Previous memory" onClick={()=>go(index-1)}><ArrowLeft/></button>
          <span>Scroll to travel</span>{index<acts.length-1?<button aria-label="Next memory" onClick={()=>go(index+1)}><ArrowRight/></button>:<button onClick={finish}>Follow the light <ArrowRight/></button>}</nav>
      </div>
    </div>
  </section>;
}
