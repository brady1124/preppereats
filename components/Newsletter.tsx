"use client";

import { useState } from "react";

// PLACEHOLDER: no email provider is connected yet. Hook this up to Square Marketing,
// Mailchimp, or similar once the client picks one.
export function Newsletter({ compact = false }: { compact?: boolean }) {
  const [done, setDone] = useState(false);
  if (done) return <p className="small" aria-live="polite">Thanks! You&apos;re on the list.</p>;
  return (
    <form
      className={`newsletter ${compact ? "compact" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
    >
      <label className="sr-only" htmlFor={compact ? "nl-footer" : "nl-main"}>Email</label>
      <input id={compact ? "nl-footer" : "nl-main"} name="email" type="email" autoComplete="email" spellCheck={false} required placeholder="you@example.com…" />
      <button className="btn btn-candy" type="submit">Sign Up</button>
    </form>
  );
}
