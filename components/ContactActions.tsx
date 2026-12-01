"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/portfolio";

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    return true;
  } catch {
    const input = document.createElement("textarea");
    input.value = profile.email;
    input.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    const owner = document.querySelector("dialog[open]") ?? document.body;
    const previous = document.activeElement;
    owner.appendChild(input);
    input.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } finally {
      input.remove();
      if (previous instanceof HTMLElement) previous.focus();
    }
    return copied;
  }
}

export function CopyEmail() {
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <span className="copy-wrap">
      <button
        className="icon-button"
        type="button"
        aria-label="Copy email address"
        title="Copy email address"
        onClick={async () => {
          const copied = await copyEmail();
          setMessage(
            copied ? "Email copied" : "Select the email address to copy it.",
          );
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setMessage(""), 2600);
        }}
      >
        {message === "Email copied" ? <Check /> : <Copy />}
      </button>
      <span role="status" className="copy-status">
        {message}
      </span>
    </span>
  );
}
