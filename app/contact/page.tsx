import { Suspense } from "react";
import ContactSuccess from "@/components/ContactSuccess";

export const metadata = { title: "Contact Noah Muller" };

export default function ContactPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-4 max-w-prose text-foreground/70">
        For a professional opportunity, a project collaboration, or feedback on a tool, send me a
        note below. If a call is easier, include a number and a good time to reach you.
      </p>

      <Suspense fallback={null}>
        <ContactSuccess />
      </Suspense>

      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <form
          name="contact"
          method="POST"
          data-netlify="true"
          netlify-honeypot="bot-field"
          action="/contact?success=1"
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
            type="submit"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Send
          </button>
          <p className="mt-3 max-w-xl text-xs text-foreground/60">
            Please don’t send medical records or personal health information. This form is for
            professional inquiries, not for booking care.
          </p>
        </form>

        <aside className="self-start rounded-lg border p-5">
          <h2 className="text-lg font-semibold">Other ways to reach me</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href="https://www.linkedin.com/in/noah-muller-20930739/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/masterno"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:underline"
              >
                GitHub
              </a>
            </li>
          </ul>
          <p className="mt-5 text-sm text-foreground/70">
            Based in Metro Vancouver, British Columbia.
          </p>
        </aside>
      </div>
    </section>
  );
}
