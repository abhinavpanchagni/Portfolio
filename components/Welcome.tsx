import type { CSSProperties } from "react";

const greetings = [
  ["en", "hello"], ["te", "నమస్కారం"], ["es", "hola"],
  ["hi", "नमस्ते"], ["fr", "bonjour"], ["ja", "こんにちは"],
];

export function Welcome() {
  return (
    <div className="welcome-screen" aria-hidden="true" style={{ "--total": greetings.length * 1000 + "ms" } as CSSProperties}>
      {greetings.map(([lang, word], index) => (
        <div key={lang} className="welcome-greeting" lang={lang} style={{ "--offset": index * 1000 + "ms" } as CSSProperties}>
          {word}
        </div>
      ))}
    </div>
  );
}
