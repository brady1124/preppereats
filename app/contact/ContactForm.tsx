"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

// PLACEHOLDER: this form doesn't send anywhere yet. Connect it to an email service
// (e.g. Resend or Formspree) once the client gives us the address to deliver to.
function Form() {
  const params = useSearchParams();
  const [sent, setSent] = useState(false);
  const topic = params.get("topic") ?? "question";

  if (sent)
    return (
      <div className="notice" role="status">
        <strong>Thanks!</strong> We got your note and will get back to you soon.
      </div>
    );

  return (
    <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <label>
        Name
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        Email
        <input name="email" type="email" required autoComplete="email" />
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
        <textarea name="message" rows={5} required />
      </label>
      <button className="btn btn-candy" type="submit">Send</button>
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
