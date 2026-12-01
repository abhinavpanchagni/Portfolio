"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./Brand";
import { navigation, profile } from "@/data/portfolio";
export function Header() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (!menuOpen) {
      if (el.open) el.close();
      return;
    }
    if (!el.open) el.showModal();
    document.documentElement.classList.add("dialog-open");
    closeButton.current?.focus();
    return () => document.documentElement.classList.remove("dialog-open");
  }, [menuOpen]);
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
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
        <div className="read-progress" />
      </header>
      <dialog
        ref={dialog}
        className="site-dialog menu-dialog"
        aria-label="Mobile navigation"
        onCancel={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current) setMenuOpen(false);
        }}
      >
        <div className="dialog-content">
          <div className="dialog-heading">
            <span className="mono">Navigation</span>
            <button
              ref={closeButton}
              className="icon-button"
              aria-label="Close dialog"
              onClick={() => setMenuOpen(false)}
            >
              <X />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={"/#" + item.id}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight />
              </Link>
            ))}
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              View résumé
              <ArrowDownToLine />
            </a>
          </nav>
        </div>
      </dialog>
    </>
  );
}
