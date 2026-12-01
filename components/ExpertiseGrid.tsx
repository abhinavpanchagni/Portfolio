"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, Cable, ChartNoAxesColumn, Compass, Database, KeyRound, Mic, Route, Shuffle, Users } from "lucide-react";
import { skills, type SkillGroup } from "@/data/skills";
import styles from "./expertise.module.css";

const symbols = {
  database: Database, api: Route, socket: Cable, key: KeyRound, compass: Compass,
  team: Users, mic: Mic, adapt: Shuffle, analysis: ChartNoAxesColumn,
};

function SkillCard({ group }: { group: SkillGroup }) {
  const [selected, setSelected] = useState(group.items[0]);
  return (
    <article className={styles.card} aria-label={group.name}>
      <div className={styles.orbit} aria-hidden="true">
        <span className={styles.planet} />
        <span className={styles.moon} />
      </div>
      <h3>{group.name}</h3>
      <ul className={styles.skills}>
        {group.items.map((skill) => {
          const Icon = "icon" in skill ? symbols[skill.icon] : null;
          return (
            <li key={skill.name}>
              <button type="button" aria-pressed={selected === skill} onClick={() => setSelected(skill)}>
                {"logo" in skill ? (
                  <Image src={`/art/skills/${skill.logo}.svg`} alt="" width={23} height={23} unoptimized />
                ) : Icon && <Icon size={21} aria-hidden="true" />}
                {skill.name}
              </button>
            </li>
          );
        })}
      </ul>
      <p className={styles.readout} aria-live="polite" aria-atomic="true">
        <Activity aria-hidden="true" size={15} />
        <span><strong>{selected.name}</strong> {selected.detail}</span>
      </p>
    </article>
  );
}

export function ExpertiseGrid() {
  return (
    <>
      <p className={styles.hint}>Select a skill to explore how it’s used.</p>
      <div className={styles.grid}>
        {skills.map((group) => <SkillCard key={group.name} group={group} />)}
      </div>
    </>
  );
}
