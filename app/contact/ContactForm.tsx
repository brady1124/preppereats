"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

// PLACEHOLDER: this form doesn't send anywhere yet. Connect it to an email service
// (e.g. Resend or Formspree) once the client gives us the address to deliver to.
function Form() {
  const params = useSearchParams();
  const [sent, setSent] = useState(false);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!dirty || sent) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, sent]);
  const topic = params.get("topic") ?? "question";

  if (sent)
    return (
      <div className="notice" role="status" aria-live="polite">
        <strong>Thanks!</strong> We got your note and will get back to you soon.
      </div>
    );

  return (
    <form className="contact-form" onChange={() => setDirty(true)} onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>
        Name
        <input name="name" required autoComplete="name" placeholder="Jane Smith…" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" spellCheck={false} placeholder="you@example.com…" />
      </label>
      <label>
        What&apos;s it about?
        <select name="topic" defaultValue={topic}>
          <option value="question">A question</option>
          <option value="order">A custom or bulk order</option>
          <option value="event">Booking us for an event</option>
          <option value="wholesale">Wholesale for my shop</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" rows={5} required autoComplete="off" placeholder="I’d like 20 bags for a birthday party…" />
      </label>
      <button className="btn btn-candy" type="submit">Send Message</button>
    </form>
  );
}

export function ContactForm() {
  return (
    <Suspense fallback={null}>
      <Form />
    </Suspense>
  );
}
