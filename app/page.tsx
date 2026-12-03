import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { getAllPostsMeta } from "../lib/blog";
import { projects } from "../lib/projectsData";
import styles from "./home.module.css";

const selectedWork = projects
  .filter((project) => project.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

const practice = [
  {
    title: "Clinical practice",
    description:
      "I compare tasks such as lifting and carrying with the demands of a job, then plan how to practise them in rehab.",
    href: "/about#clinical",
  },
  {
    title: "Building software",
    description:
      "I build tools for the decisions that follow an assessment: what to record, what to change, and what to check next time.",
    href: "/projects",
  },
  {
    title: "Personal training",
    description:
      "I use training logs, exercise technique, and recovery to decide when to add load or give a movement more practice.",
    href: "/about#training",
  },
];

function SelectedWork() {
  return (
    <section className={styles.work} aria-labelledby="selected-work">
      <div className={styles.shell}>
        <div className={styles.sectionHeading}>
          <h2 id="selected-work" tabIndex={-1}>
            Selected work
          </h2>
          <Link href="/projects" className={styles.textLink}>
            All projects <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        <div className={styles.workList}>
          {selectedWork.map((project, index) => (
            <article key={project.title} className={styles.workItem}>
              {project.preview && (
                <Image
                  src={project.preview.src}
                  alt={project.preview.alt}
                  width={1140}
                  height={740}
                  sizes={
                    index === 0
                      ? "(max-width: 847px) 90vw, 740px"
                      : "(max-width: 847px) 90vw, 568px"
                  }
                  className={styles.preview}
                />
              )}
              <div className={styles.projectCopy}>
                <p className={styles.projectArea}>{project.technologies[0]}</p>
                <h3>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.projectLinks}>
                  {project.caseStudySlug && (
                    <Link
                      href={"/projects/" + project.caseStudySlug}
                      className={styles.textLink}
                      aria-label={"Read the " + project.title + " case study"}
                    >
                      Read case study <ArrowRight size={16} aria-hidden />
                    </Link>
                  )}
                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      className={styles.textLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.liveLabel ?? "View project"} <ArrowUpRight size={16} aria-hidden />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                  )}
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      className={styles.textLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View on GitHub <ArrowUpRight size={16} aria-hidden />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const posts = getAllPostsMeta().slice(0, 3);

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.shell + " " + styles.heroLayout}>
          <div>
            <p className={styles.context}>Registered kinesiologist · Metro Vancouver, BC</p>
            <h1 id="home-title">Tools for rehab and coaching.</h1>
            <p className={styles.introduction}>
              At CBI Health, I help people prepare to return to work. I build software to help
              coaches review check-ins and clinicians record movement assessments.
            </p>
            <div className={styles.actions}>
              <a href="#selected-work" className={styles.primaryLink}>
                See my work <ArrowDown size={16} aria-hidden />
              </a>
              <Link href="/contact" className={styles.textLink}>
                Get in touch <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
            <p className={styles.credentials}>
              BCAK member · CSEP-CPT
              <Link href="/credentials" className={styles.textLink}>
                View credentials
              </Link>
            </p>
          </div>
          <Image
            src="/images/headshot.png"
            alt="Portrait of Noah Muller in a navy suit"
            width={1024}
            height={1024}
            sizes="(max-width: 767px) 208px, (max-width: 1199px) 29vw, 360px"
            preload
            className={styles.portrait}
          />
        </div>
      </section>

      <SelectedWork />

      <div className={styles.shell + " " + styles.notes}>
        <section aria-labelledby="practice-title">
          <h2 id="practice-title">How I work</h2>
          <ul>
            {practice.map(({ title, description, href }) => (
              <li key={title}>
                <h3>
                  <Link href={href} className={styles.textLink}>
                    {title} <ArrowRight size={16} aria-hidden />
                  </Link>
                </h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="writing-title">
          <div className={styles.sectionHeading}>
            <h2 id="writing-title">Recent posts</h2>
            <Link href="/blog" className={styles.textLink}>
              All posts <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
          <ul>
            {posts.map((post) => (
              <li key={post.slug}>
                <h3>
                  <Link href={"/blog/" + post.slug} className={styles.textLink}>
                    {post.title}
                  </Link>
                </h3>
                {post.excerpt && <p>{post.excerpt}</p>}
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-CA", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "UTC",
                  })}
                </time>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
