import type { CSSProperties } from "react";

// Each glyph begins and ends at the same baseline so the pen can join letters.
const letters = {
  h: [42, "M0 64 Q12 58 23 29 Q36 -3 26 7 Q17 10 11 64 Q28 31 31 44 Q23 72 42 64"],
  e: [35, "M0 64 Q24 56 21 46 Q17 38 9 48 Q-1 76 35 64"],
  l: [27, "M0 64 Q19 46 23 18 Q27 -2 18 8 Q6 19 6 52 Q4 74 27 64"],
  o: [37, "M0 64 Q5 45 17 44 Q30 43 22 61 Q11 79 6 62 Q4 52 16 45 Q20 61 37 64"],
  a: [39, "M0 64 Q9 40 22 44 Q29 49 17 62 Q1 77 6 57 Q10 44 25 45 L20 62 Q18 71 39 64"],
  b: [39, "M0 64 Q20 46 24 18 Q29 -1 18 8 Q7 20 6 64 Q13 42 24 45 Q33 48 21 63 Q11 74 9 62 Q22 71 39 64"],
  n: [40, "M0 64 Q5 57 12 44 L7 64 Q24 39 29 46 Q31 49 25 60 Q21 72 40 64"],
  j: [28, "M0 64 Q10 57 18 45 Q12 82 1 92 Q-13 100 -6 85 Q0 77 28 64 M21 32 l1 -2"],
  u: [41, "M0 64 Q9 53 14 45 Q0 81 20 62 L30 45 Q18 72 41 64"],
  r: [35, "M0 64 Q9 55 15 41 Q22 33 20 41 L16 48 Q32 42 27 52 Q17 73 35 64"],
} as const;

function script(word: string) {
  let width = 0;
  const paths = [...word].map((char, index) => {
    const [advance, d] = letters[char as keyof typeof letters];
    const x = width;
    width += advance;
    return <path key={index} d={d} transform={`translate(${x} 0)`} pathLength="1"
      style={{ "--start": index / word.length, "--length": 1 / word.length } as CSSProperties} />;
  });
  return <svg viewBox={`-9 0 ${width + 20} 104`} fill="none" stroke="currentColor" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round">{paths}</svg>;
}

const greetings = [
  ["en", "hello"], ["te", "నమస్కారం"], ["es", "hola"],
  ["hi", "नमस्ते"], ["fr", "bonjour"], ["ja", "こんにちは"],
];

export function Welcome() {
  return (
    <div className="welcome-screen" aria-hidden="true" style={{ "--total": greetings.length * 1000 + "ms" } as CSSProperties}>
      {greetings.map(([lang, word], index) => (
        <div key={lang} className="welcome-greeting" lang={lang} style={{ "--offset": index * 1000 + "ms" } as CSSProperties}>
          {/^[a-z]+$/.test(word) ? script(word) : <span>{word}</span>}
        </div>
      ))}
    </div>
  );
}
