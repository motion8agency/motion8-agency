"use client";

import { useState } from "react";

const FILENAME = "ai-acceptable-use-policy-template.txt";

const BTN =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-6 text-[14px] font-bold transition-colors";

export function PolicyActions({ text }: { text: string }) {
  const [status, setStatus] = useState("");

  const flash = (message: string) => {
    setStatus(message);
    window.setTimeout(() => setStatus((s) => (s === message ? "" : s)), 4000);
  };

  const download = () => {
    try {
      const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = FILENAME;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      flash("Download started.");
    } catch {
      flash("Download failed. Use Copy or Print instead.");
    }
  };

  const copy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        ta.remove();
        if (!ok) throw new Error("copy failed");
      }
      flash("Copied to clipboard.");
    } catch {
      flash("Couldn't copy automatically. Select the text below and copy it.");
    }
  };

  return (
    <div className="print-hide">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="button" onClick={download} className={`${BTN} bg-terracotta text-white shadow-cta hover:bg-terracotta-dark`}>
          Download (.txt)
        </button>
        <button
          type="button"
          onClick={copy}
          className={`${BTN} border-[1.5px] border-edge-stone text-light-body hover:border-light-body`}
        >
          Copy to clipboard
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className={`${BTN} border-[1.5px] border-edge-stone text-light-body hover:border-light-body`}
        >
          Print / save as PDF
        </button>
      </div>
      <p role="status" aria-live="polite" className="m-0 mt-3 min-h-[1.5em] text-[13.5px] font-bold text-terracotta-dark">
        {status}
      </p>
    </div>
  );
}
