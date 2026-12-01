import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="shell footer">
      <Brand />
      <span>
        © {profile.edition} {profile.name}
      </span>
      <Link href="#top">
        Back to top <ArrowUp size={15} />
      </Link>
    </footer>
  );
}
