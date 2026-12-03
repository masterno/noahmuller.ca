import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { Instrument_Serif } from "next/font/google";
import {
  credentialCategories,
  type Credential,
  type CredentialCategory,
} from "../../lib/credentialsData";
import styles from "./credentials.module.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--credential-display",
});

// Refresh the historical status of dated records daily.
export const revalidate = 86400;

const featuredCredentials = credentialCategories.flatMap(({ items }) =>
  items.filter((item) => item.featured),
);
const credentialCount = credentialCategories.reduce((total, { items }) => total + items.length, 0);

const credentialDay = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const credentialMonth = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const vancouverDate = new Intl.DateTimeFormat("en-CA", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "America/Vancouver",
});

function CredentialProof({ item }: { item: Credential }) {
  if (!item.link) return null;

  const label = item.proofLabel ?? "View certificate";

  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label + " for " + item.title + " (opens in a new tab)"}
      className={styles.proof}
    >
      {label}
      <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
    </a>
  );
}

function CredentialDetails({ item }: { item: Credential }) {
  if (!item.description && !item.bullets?.length) return null;

  return (
    <details className={styles.details}>
      <summary aria-label={"Details for " + item.title}>
        <ChevronDown aria-hidden className="size-3.5 shrink-0" />
        Details
      </summary>
      <div className={styles.detailsBody}>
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

function CredentialDates({
  item,
  today,
  className,
}: {
  item: Credential;
  today: string;
  className: string;
}) {
  const { dateNote, expiresOn } = item;
  if (!dateNote && !expiresOn) return null;

  const historical = expiresOn && expiresOn < today.slice(0, expiresOn.length);
  const expiry =
    expiresOn &&
    (expiresOn.length === 7
      ? credentialMonth.format(new Date(expiresOn + "-01T00:00:00Z"))
      : credentialDay.format(new Date(expiresOn + "T00:00:00Z")));

  return (
    <p className={className}>
      {dateNote && <span>{dateNote}</span>}
      {historical && <strong>Historical</strong>}
      {expiresOn && (
        <span>
          {historical ? "Expired " : "Valid through "}
          <time dateTime={expiresOn}>{expiry}</time>
        </span>
      )}
    </p>
  );
}

function SectionLinks() {
  return (
    <ul role="list" className={styles.sectionLinks}>
      {credentialCategories.map(({ id, name, shortName, items }) => (
        <li key={id}>
          <a href={"#" + id}>
            {shortName ?? name}
            <span aria-hidden className={styles.count}>
              {items.length}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function CredentialSection({ category, today }: { category: CredentialCategory; today: string }) {
  return (
    <section aria-labelledby={category.id} className={styles.category}>
      <h3 id={category.id} tabIndex={-1} className={styles.categoryTitle}>
        {category.name}
      </h3>
      <ul role="list" className={styles.records}>
        {category.items.map((item) => (
          <li key={item.title} className={styles.record}>
            <div className={styles.recordIdentity}>
              <h4>{item.title}</h4>
              <p className={styles.identityMeta}>
                {item.issuer && (
                  <>
                    {item.issuer} <span aria-hidden>·</span>{" "}
                  </>
                )}
                {item.kind ?? "Coursework"}
              </p>
              <CredentialDetails item={item} />
            </div>
            <CredentialDates item={item} today={today} className={styles.recordDates} />
            {item.link && (
              <div className={styles.recordProof}>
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
  const today = vancouverDate.format(new Date());

  return (
    <div className={display.variable + " " + styles.page}>
      <header className={styles.masthead}>
        <div className={styles.shell + " " + styles.mastheadContent}>
          <div className={styles.intro}>
            <h1>Credentials</h1>
            <p>
              My professional registration, education, and training in kinesiology, exercise
              science, and technology.
            </p>
            <div className={styles.introActions}>
              <a href="#credential-index" className={styles.browse}>
                View all credentials <ArrowDown aria-hidden className="size-4 shrink-0" />
              </a>
              <a href="https://www.credly.com/users/noah-muller" className={styles.proof}>
                View my Credly badges <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
              </a>
              <a
                href="https://www.skills.google/public_profiles/4fed170e-c43e-433b-869a-c97936a4688c"
                className={styles.proof}
              >
                View my Google Skills badges{" "}
                <ArrowUpRight aria-hidden className="size-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <section aria-labelledby="featured-qualifications" className={styles.featured}>
            <h2 id="featured-qualifications">Featured qualifications</h2>
            <ul role="list">
              {featuredCredentials.map((item) => (
                <li key={item.title} className={styles.featuredItem}>
                  <div>
                    <h3>{item.title}</h3>
                    <p className={styles.identityMeta}>{item.issuer}</p>
                    <CredentialDates item={item} today={today} className={styles.featuredDates} />
                  </div>
                  <CredentialProof item={item} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </header>

      <section aria-labelledby="credential-index" className={styles.shell + " " + styles.directory}>
        <div className={styles.indexTitle}>
          <h2 id="credential-index" tabIndex={-1}>
            Education, certifications &amp; training
          </h2>
          <p className={styles.count}>{credentialCount} credentials</p>
        </div>
        <div className={styles.directoryLayout}>
          <nav aria-label="On this page" className={styles.rail}>
            <p className={styles.navLabel}>On this page</p>
            <SectionLinks />
          </nav>
          <nav aria-label="On this page" className={styles.mobileNav}>
            <details>
              <summary>
                Jump to a section
                <ChevronDown aria-hidden className="size-4 shrink-0" />
              </summary>
              <SectionLinks />
            </details>
          </nav>

          <div className={styles.categories}>
            {credentialCategories.map((category) => (
              <CredentialSection key={category.id} category={category} today={today} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
