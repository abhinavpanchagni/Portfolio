import type { CSSProperties } from "react";

const greetingMs = 300;

const greetings = [
  ["en", "hello"], ["te", "నమస్కారం"], ["es", "hola"],
  ["hi", "नमस्ते"], ["fr", "bonjour"], ["ja", "こんにちは"],
];

export function Welcome() {
  return (
    <div className="welcome-screen" aria-hidden="true" style={{ "--beat": greetingMs + "ms", "--total": greetings.length * greetingMs + "ms" } as CSSProperties}>
      {greetings.map(([lang, word], index) => (
        <div key={lang} className="welcome-greeting" lang={lang} style={{ "--offset": index * greetingMs + "ms" } as CSSProperties}>
          {word}
        </div>
      ))}
    </div>
  );
}
