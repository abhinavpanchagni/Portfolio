"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Command,
  CornerDownLeft,
  Menu,
  Search,
  X,
} from "lucide-react";
import { Brand } from "./Brand";
import { copyEmail } from "./ContactActions";
import { navigation, profile } from "@/data/portfolio";
import { projects } from "@/data/projects";

type Panel = "menu" | "commands" | null;
const commands = [
  ...navigation.map((item) => ({
    label: item.label,
    target: "/#" + item.id,
    kind: "Section",
  })),
  ...projects.map((item) => ({
    label: item.name,
    target: "/projects/" + item.slug + "/",
    kind: "Case study",
  })),
  { label: "View résumé", target: profile.resume, kind: "PDF" },
  { label: "Copy email address", target: "copy", kind: "Contact" },
  { label: "Open GitHub", target: profile.github, kind: "Profile" },
];

export function Header() {
  const path = usePathname();
  const router = useRouter();
  const [panel, setPanel] = useState<Panel>(null);
  const [active, setActive] = useState("");
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(0);
  const [feedback, setFeedback] = useState("");
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const matches = commands.filter((item) =>
    (item.label + " " + item.kind)
      .toLowerCase()
      .includes(query.toLowerCase().trim()),
  );

  function openCommands() {
    setQuery("");
    setCurrent(0);
    setFeedback("");
    setPanel("commands");
  }
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPanel((old) => (old === "commands" ? null : "commands"));
        setQuery("");
        setCurrent(0);
        setFeedback("");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!panel) {
      if (el.open) el.close();
      return;
    }
    if (!el.open) el.showModal();
    document.documentElement.classList.add("dialog-open");
    if (panel === "commands") search.current?.focus();
    else closeButton.current?.focus();
    return () => document.documentElement.classList.remove("dialog-open");
  }, [panel]);
  useEffect(() => {
    let frame = 0;
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((el) => el !== null);
    function measure() {
      frame = 0;
      const y = window.scrollY;
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      header.current?.style.setProperty(
        "--progress",
        String(distance > 0 ? Math.min(1, y / distance) : 0),
      );
      header.current?.toggleAttribute("data-scrolled", y > 16);
      const reached = sections.filter(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.4,
      );
      setActive(path !== "/" ? "work" : (reached.at(-1)?.id ?? ""));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [path]);
  async function run(target: string) {
    if (target === "copy") {
      setFeedback((await copyEmail()) ? "Email copied" : profile.email);
      return;
    }
    setPanel(null);
    if (target.startsWith("https:") || target === profile.resume)
      window.open(target, "_blank", "noopener,noreferrer");
    else router.push(target);
  }
  return (
    <>
      <header className="site-header" ref={header}>
        <div className="shell header-inner">
          <Brand />
          <nav aria-label="Main navigation" className="desktop-nav">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={"/#" + item.id}
                aria-current={active === item.id ? "location" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="command-trigger"
              onClick={openCommands}
              aria-label="Open command palette"
              title="Command palette (Ctrl or Cmd + K)"
            >
              <Command size={13} />
              <span>K</span>
            </button>
            <a
              className="nav-resume"
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <ArrowUpRight size={15} />
            </a>
            <button
              className="mobile-trigger icon-button"
              aria-label="Open navigation menu"
              aria-expanded={panel === "menu"}
              onClick={() => setPanel("menu")}
            >
              <Menu />
            </button>
          </div>
        </div>
        <div className="read-progress" />
      </header>
      <dialog
        ref={dialog}
        className={"site-dialog " + (panel === "menu" ? "menu-dialog" : "")}
        aria-label={panel === "menu" ? "Mobile navigation" : "Command palette"}
        onCancel={() => setPanel(null)}
        onClick={(event) => {
          if (event.target === dialog.current) setPanel(null);
        }}
      >
        <div className="dialog-content">
          <div className="dialog-heading">
            <span className="mono">
              {panel === "menu" ? "Navigation" : "Command palette"}
            </span>
            <button
              ref={closeButton}
              className="icon-button"
              aria-label="Close dialog"
              onClick={() => setPanel(null)}
            >
              <X />
            </button>
          </div>
          {panel === "menu" ? (
            <nav aria-label="Mobile navigation">
              {navigation.map((item) => (
                <Link
                  key={item.id}
                  href={"/#" + item.id}
                  onClick={() => setPanel(null)}
                >
                  {item.label}
                  <ArrowUpRight />
                </Link>
              ))}
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                onClick={() => setPanel(null)}
              >
                View résumé
                <ArrowDownToLine />
              </a>
              <button onClick={openCommands}>
                Command palette
                <Command />
              </button>
            </nav>
          ) : (
            <>
              <div className="command-search">
                <Search size={19} />
                <input
                  ref={search}
                  aria-label="Search commands"
                  role="combobox"
                  aria-controls="palette-list"
                  aria-expanded="true"
                  aria-autocomplete="list"
                  aria-activedescendant={
                    matches.length ? "command-" + current : undefined
                  }
                  placeholder="Search sections and actions…"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setCurrent(0);
                    setFeedback("");
                  }}
                  onKeyDown={(event) => {
                    if (!matches.length) return;
                    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                      event.preventDefault();
                      const next =
                        (current +
                          (event.key === "ArrowDown" ? 1 : -1) +
                          matches.length) %
                        matches.length;
                      setCurrent(next);
                      document
                        .getElementById("command-" + next)
                        ?.scrollIntoView({ block: "nearest" });
                    }
                    if (event.key === "Enter") {
                      event.preventDefault();
                      void run(matches[current].target);
                    }
                  }}
                />
              </div>
              <ul
                id="palette-list"
                role="listbox"
                aria-label="Matching commands"
              >
                {matches.map((item, index) => (
                  <li
                    key={item.target}
                    id={"command-" + index}
                    role="option"
                    aria-selected={current === index}
                    onPointerMove={() => setCurrent(index)}
                    onClick={() => void run(item.target)}
                  >
                    <span>{item.label}</span>
                    <small>{item.kind}</small>
                  </li>
                ))}
              </ul>
              {!matches.length && (
                <p className="empty-results">No matching commands.</p>
              )}
              <div className="command-hint">
                <span role="status">{feedback || "↑ ↓ to navigate"}</span>
                <span>
                  <CornerDownLeft size={14} /> Select
                </span>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
