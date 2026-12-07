"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";

export default function ContactForm({
  email,
  labels,
}: {
  email: string;
  labels: {
    name: string;
    email: string;
    message: string;
    submit: string;
    formHint: string;
    subject: string;
    draftReady: string;
  };
}) {
  const [draftOpened, setDraftOpened] = useState(false);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = [
      `${labels.name}: ${fields.get("name")}`,
      `${labels.email}: ${fields.get("email")}`,
      "",
      fields.get("message"),
    ].join("\r\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(labels.subject)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }

  return (
    <form className="contact-form" action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={openDraft}>
      <div className="contact-fields">
        <label>
          {labels.name}
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          {labels.email}
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
      </div>
      <label>
        {labels.message}
        <textarea name="message" rows={4} required maxLength={1500} />
      </label>
      <button className="button button-dark" type="submit" aria-describedby="contact-form-hint">
        {labels.submit} <ArrowUpRight size={18} aria-hidden="true" />
      </button>
      <p id="contact-form-hint" role="status">{draftOpened ? labels.draftReady : labels.formHint}</p>
    </form>
  );
}
