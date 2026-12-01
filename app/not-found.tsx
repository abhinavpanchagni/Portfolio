import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="shell not-found">
      <span className="mono">404</span>
      <h1>Page not found.</h1>
      <Link className="button primary" href="/">
        Return to portfolio
      </Link>
    </main>
  );
}
