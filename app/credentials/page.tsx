import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  credentialCategories,
  type Credential,
  type CredentialCategory,
} from "../../lib/credentialsData";

const featuredCredentials = credentialCategories.flatMap(({ items }) =>
  items.filter((item) => item.featured),
);

const focus =
  "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";
const proofStyle =
  "inline-flex min-h-7 items-center gap-1 font-medium text-[color-mix(in_oklab,var(--primary)_72%,var(--foreground))] underline decoration-current/40 underline-offset-4 hover:decoration-current";

function CredentialProof({ item }: { item: Credential }) {
  if (!item.link) return null;

  const label = item.proofLabel ?? "View certificate";

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label + " for " + item.title + " (opens in a new tab)"}
      className={proofStyle + " " + focus}
    >
      {label}
      <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
    </a>
  );
}

function CredentialDetails({ item }: { item: Credential }) {
  if (!item.description && !item.bullets?.length) return null;

  return (
    <details className="group mt-0.5">
      <summary
        aria-label={"Details for " + item.title}
        className={
          "inline-flex min-h-6 cursor-pointer list-none items-center gap-1 text-sm text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden " +
          focus
        }
      >
        <ChevronDown aria-hidden className="size-3.5 group-open:rotate-180" />
        Details
      </summary>
      <div className="mt-2 max-w-prose space-y-2 border-l border-border pl-3 text-sm leading-relaxed text-foreground/80">
        {item.description && <p>{item.description}</p>}
        {!!item.bullets?.length && (
          <ul className="list-disc space-y-1 pl-4">
            {item.bullets.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}

function CredentialStatus({ item }: { item: Credential }) {
  if (!item.validThrough) return null;

  return <span>Valid through {item.validThrough}</span>;
}

function SectionLinks() {
  return (
    <ul role="list" className="space-y-1">
      {credentialCategories.map(({ id, name, shortName }) => (
        <li key={id}>
          <a
            href={"#" + id}
            className={
              "inline-flex min-h-7 items-center py-1 leading-snug text-muted-foreground underline-offset-4 hover:text-foreground hover:underline " +
              focus
            }
          >
            {shortName ?? name}
          </a>
        </li>
      ))}
    </ul>
  );
}

function CredentialSection({ category }: { category: CredentialCategory }) {
  return (
    <section aria-labelledby={category.id}>
      <h2
        id={category.id}
        tabIndex={-1}
        className="scroll-mt-20 text-xl font-semibold tracking-tight outline-offset-4 sm:text-2xl"
      >
        {category.name}
      </h2>
      <ul role="list" className="mt-4 divide-y divide-border border-y border-border">
        {category.items.map((item) => (
          <li
            key={item.title}
            className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[minmax(0,1fr)_auto]"
          >
            <div className="min-w-0">
              <h3 className="font-semibold leading-snug">{item.title}</h3>
              <p className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm text-muted-foreground">
                <span>{item.issuer}</span>
                <span aria-hidden>·</span>
                <span>{item.kind ?? "Coursework"}</span>
              </p>
              {item.validThrough && (
                <p className="mt-1 text-sm text-muted-foreground">
                  <CredentialStatus item={item} />
                </p>
              )}
              <CredentialDetails item={item} />
            </div>
            {item.link && (
              <div className="text-sm sm:justify-self-end">
                <CredentialProof item={item} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function CredentialsPage() {
  return (
    <div className="mx-auto max-w-[72rem] px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Credentials</h1>
          <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-muted-foreground">
            Professional registration, education, certifications, and continuing education.
          </p>
        </div>
        <a
          href="https://www.credly.com/users/noah-muller"
          className={proofStyle + " text-sm " + focus}
        >
          View Credly badges <ArrowUpRight aria-hidden className="size-3.5" />
        </a>
      </header>

      <section
        aria-labelledby="featured-qualifications"
        className="mt-7 rounded-xl border border-primary/15 bg-primary/6 px-5 pt-5 pb-1 sm:mt-9 sm:px-7 sm:pt-6 sm:pb-6"
      >
        <h2 id="featured-qualifications" className="text-sm font-semibold">
          Featured qualifications
        </h2>
        <ul
          role="list"
          className="mt-2 grid divide-y divide-primary/15 sm:mt-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {featuredCredentials.map((item) => (
            <li
              key={item.title}
              className="flex flex-col items-start py-4 first:pt-2 last:pb-4 sm:px-5 sm:py-0 sm:first:pt-0 sm:first:pl-0 sm:last:pr-0 sm:last:pb-0 lg:px-6"
            >
              <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                {item.kind}
              </p>
              <h3 className="mt-1 text-lg font-semibold leading-snug tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.issuer}</p>
              {item.validThrough && (
                <p className="mt-1 text-sm text-muted-foreground">
                  <CredentialStatus item={item} />
                </p>
              )}
              <div className="mt-auto pt-1.5 text-sm">
                <CredentialProof item={item} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 grid min-w-0 gap-8 lg:mt-12 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
        <nav
          aria-label="On this page"
          className="hidden self-start text-sm lg:sticky lg:top-20 lg:block"
        >
          <h2 className="mb-2 font-semibold">On this page</h2>
          <div className="border-l border-border pl-3">
            <SectionLinks />
          </div>
        </nav>
        <nav aria-label="On this page" className="border-y border-border text-sm lg:hidden">
          <details className="group">
            <summary
              className={
                "flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 font-semibold [&::-webkit-details-marker]:hidden " +
                focus
              }
            >
              Jump to a section
              <ChevronDown aria-hidden className="size-4 group-open:rotate-180" />
            </summary>
            <div className="pb-3">
              <SectionLinks />
            </div>
          </details>
        </nav>

        <div className="space-y-10 sm:space-y-14">
          {credentialCategories.map((category) => (
            <CredentialSection key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
