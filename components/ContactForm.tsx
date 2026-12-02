"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [phase, setPhase] = useState<"idle" | "sending" | "success" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase === "sending") return;
    const form = event.currentTarget;
    const fields = new URLSearchParams();
    new FormData(form).forEach((value, name) => {
      if (typeof value === "string") fields.append(name, value);
    });
    setPhase("sending");
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: fields.toString(),
      });
      if (!response.ok) throw new Error("Delivery not accepted");
      form.reset();
      setPhase("success");
    } catch {
      setPhase("error");
    }
  }
  return (
    <form
      name="contact"
      method="POST"
      action="/__forms.html"
      onSubmit={submit}
      className="grid gap-4"
    >
      {/* Netlify needs this hidden input to map the form */}
      <input type="hidden" name="form-name" value="contact" />
      {/* Honeypot field */}
      <input type="text" name="bot-field" className="hidden" aria-hidden />

      <div className="grid gap-1">
        <label className="text-sm text-foreground/80" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="h-10 rounded-md border bg-background px-3"
          placeholder="Your name"
          required
          autoComplete="name"
        />
      </div>
      <div className="grid gap-1">
        <label className="text-sm text-foreground/80" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="h-10 rounded-md border bg-background px-3"
          placeholder="you@example.com"
          required
          autoComplete="email"
          inputMode="email"
        />
      </div>
      <div className="grid gap-1">
        <label className="text-sm text-foreground/80" htmlFor="phone">
          Phone (optional)
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="h-10 rounded-md border bg-background px-3"
          placeholder="(555) 123-4567"
          autoComplete="tel"
          inputMode="tel"
          title="Use digits and optional +, spaces, dashes, or parentheses"
        />
      </div>
      <div className="grid gap-1">
        <label className="text-sm text-foreground/80" htmlFor="reason">
          Reason for contact
        </label>
        <select
          id="reason"
          name="reason"
          className="h-10 rounded-md border bg-background px-3"
          defaultValue="General Inquiry"
        >
          <option>General Inquiry</option>
          <option>Professional Opportunity</option>
          <option>Project Feedback</option>
          <option>Technology Project</option>
          <option>Other</option>
        </select>
      </div>
      <div className="grid gap-1">
        <label className="text-sm text-foreground/80" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className="min-h-32 rounded-md border bg-background px-3 py-2"
          placeholder="What would you like to discuss?"
          required
          minLength={10}
        />
      </div>
      <button
        disabled={phase === "sending"}
        type="submit"
        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        {phase === "sending" ? "Sending…" : "Send"}
      </button>
      <p role="status" aria-live="polite">
        {phase === "success" && "Thanks for getting in touch. Your message was sent."}
        {phase === "error" &&
          "The message wasn’t sent. Your text is still here. Try again or reach me on LinkedIn."}
      </p>
      <noscript>
        <p>
          For a direct alternative without JavaScript, use the LinkedIn link under Other ways to
          reach me.
        </p>
      </noscript>
      <p className="mt-3 max-w-xl text-xs text-foreground/60">
        Please don’t send medical records or personal health information. This form is for
        professional inquiries, not for booking care.
      </p>
    </form>
  );
}
