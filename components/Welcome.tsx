const greetings = [
  ["en", "Hello"], ["te", "నమస్కారం"], ["hi", "नमस्ते"],
  ["es", "Hola"], ["fr", "Bonjour"], ["ja", "こんにちは"],
];

export function Welcome() {
  return (
    <div className="welcome-screen" aria-hidden="true">
      {greetings.map(([language, word], index) => (
        <span key={language} lang={language} style={{ animationDelay: index * 360 + "ms" }}>{word}</span>
      ))}
    </div>
  );
}
