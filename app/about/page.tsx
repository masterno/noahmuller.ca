import Link from "next/link";
import HeroProfileCard from "@/components/HeroProfileCard";

export const metadata = { title: "About Noah Muller | Kinesiology and health technology" };

const inline = "font-medium underline underline-offset-4";
const chapter = "mt-10 scroll-mt-20 border-t pt-8";
const body = "mt-3 max-w-prose text-foreground/80 leading-relaxed";
const heading = "text-2xl font-semibold tracking-tight";

export default function AboutPage() {
  return (
    <article className="container mx-auto px-4 py-12">
      <section id="bio" className="grid items-start gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-sm font-semibold text-primary">About Noah Muller</p>
          <h1 className="mt-3 max-w-[20ch] text-4xl font-semibold tracking-tight">
            From the job site to the rehab clinic
          </h1>
          <p className={body}>
            Before I worked in rehab, I spent more than a decade in construction and landscaping,
            including leading crews. Carrying a load across uneven ground is a different job from
            lifting it once in a gym. That distinction still shapes the questions I ask in an
            assessment.
          </p>
          <p className={body}>
            I earned my Bachelor of Kinesiology at UBC. Today I’m a BCAK-registered kinesiologist at
            CBI Health, a CSEP-Certified Personal Trainer, and a developer based in Metro Vancouver.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/credentials" className={inline}>
              View my credentials
            </Link>
            <a href="/Noah_Muller_Resume.pdf" className={inline}>
              Résumé (PDF)
            </a>
            <Link href="/ohs" className={inline}>
              Occupational health and safety background
            </Link>
          </div>
        </div>
        <HeroProfileCard />
      </section>
      <section id="clinical" className={chapter}>
        <h2 className={heading}>Active rehab and return to work</h2>
        <p className={body}>
          I use functional assessments to compare what a person can do now with what their work asks
          of them. For a lifting task, that means asking where the load starts, how high it needs to
          go, and how often the worker repeats it. Those details help me choose exercises, plan
          progressions, and document change at a later visit.
        </p>
      </section>
      <section id="training" className={chapter}>
        <h2 className={heading}>Strength training and coaching</h2>
        <p className={body}>
          Years of strength training taught me to look at more than the weight on the bar. I
          consider technique, effort, recovery, and the time someone actually has to train. As a
          CSEP-CPT, I use those details to decide when to add load, adjust an exercise, or keep
          practising it.
        </p>
      </section>
      <section id="technology" className={chapter}>
        <h2 className={heading}>Why I build software</h2>
        <p className={body}>
          Three questions keep coming up in my work: Who needs a coaching follow-up? What changed
          between assessments? Where can I learn the science behind a movement? I built Fitflux,
          KinTools, and Open Exercise Science to work on those questions.
        </p>
        <div className="mt-5 flex flex-wrap gap-4">
          <Link href="/projects" className={inline}>
            See my work
          </Link>
          <Link href="/contact" className={inline}>
            Get in touch
          </Link>
        </div>
      </section>
    </article>
  );
}
