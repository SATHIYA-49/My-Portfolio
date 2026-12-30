"use client";
import { Send } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { links } from "@/lib/data";

const field = "mt-2 w-full rounded-2xl border border-accent-ink/15 bg-white/40 px-4 py-3 font-normal text-foreground placeholder:text-muted/60 shadow-sm shadow-accent-ink/5 transition duration-200 focus:border-accent-ink focus:bg-white/65 focus:ring-4 focus:ring-accent/15 focus:outline-none";
export default function Contact() {
  const [note, setNote] = useState("");
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${d.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setNote(`If no email app opened, write to ${links.email}.`);
  }
  return (
    <form onSubmit={submit} className="contact-form grid gap-5 rounded-3xl p-6 font-semibold sm:gap-6 sm:p-8">
      <label className="text-sm text-foreground">
        Your name
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm text-foreground">
        Your email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-sm text-foreground">
        Message
        <textarea name="message" required minLength={10} rows={5} className={`${field} resize-y`} />
      </label>
      <button type="submit" className="btn btn-primary w-fit">
        <Send size={16} aria-hidden="true" /> Open email draft
      </button>
      <p role="status" aria-live="polite" className="min-h-6 font-normal text-sm text-muted">{note}</p>
    </form>
  );
}
