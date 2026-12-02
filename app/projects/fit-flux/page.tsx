import Image from "next/image";
import Link from "next/link";

export default function FitfluxCaseStudy() {
  return (
    <article className="container mx-auto px-4 py-12">
      <Link href="/projects" className="text-sm text-primary underline">
        Back to projects
      </Link>
      <p className="mt-8 text-sm font-semibold text-primary">Coaching software · Case study</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Fitflux</h1>
      <p className="mt-4 max-w-prose text-lg text-foreground/80">
        When a client reports a rough week, a coach needs more than a notification. What was
        planned, what actually happened, and what needs to change?
      </p>
      <figure className="mt-7 max-w-3xl">
        <Image
          src="/images/fitflux-preview.webp"
          alt="A fictional coach’s Daily Review in Fitflux, with client check-ins grouped for follow-up."
          width={1140}
          height={740}
          sizes="(max-width: 800px) 95vw, 768px"
          className="h-auto w-full rounded-lg border"
        />
        <figcaption className="mt-2 text-sm text-foreground/70">
          Daily Review in the public walkthrough. All displayed coaching data is fictional.
        </figcaption>
      </figure>
      <div className="mt-8 max-w-prose space-y-6">
        <section>
          <h2 className="text-xl font-semibold">Start with the client’s day</h2>
          <p className="mt-2">
            A client can see the next workout, log readiness, and check in. Those entries stay with
            the training plan rather than becoming separate messages the coach has to piece
            together.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-semibold">Give the coach a useful next step</h2>
          <p className="mt-2">
            Daily Review puts recent check-ins, recovery, and planned follow-ups in one place. The
            coach can open the context, message the client, or adjust the program. The decision
            stays with the coach.
          </p>
        </section>
        <section className="rounded-lg border bg-secondary/30 p-5">
          <h2 className="font-semibold">See the workflow</h2>
          <p className="mt-2">
            The public product walkthrough uses fictional coaching data. Access to the app is
            currently through a waitlist.
          </p>
          <a
            href="https://www.fitflux.co/"
            className="mt-3 inline-block text-primary underline underline-offset-4"
          >
            Explore Fitflux
          </a>
        </section>
      </div>
    </article>
  );
}
