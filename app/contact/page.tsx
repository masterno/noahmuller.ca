import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact Noah Muller" };

export default function ContactPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Contact</h1>
      <p className="mt-4 max-w-prose text-foreground/70">
        For a professional opportunity, a project collaboration, or feedback on a tool, send me a
        note below. If a call is easier, include a number and a good time to reach you.
      </p>

      <div className="mt-8 grid items-start gap-8 md:grid-cols-2">
        <ContactForm />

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
