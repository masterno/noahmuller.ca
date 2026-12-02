import Image from "next/image";
import Link from "next/link";

type Props = {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  liveLabel?: string | null;
  image?: string | null;
  imageDark?: string | null;
  preview?: { src: string; alt: string };
  caseStudySlug?: string;
};

export function ProjectCard({
  title,
  description,
  technologies,
  githubUrl,
  liveUrl,
  liveLabel,
  image,
  imageDark,
  preview,
  caseStudySlug,
}: Props) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border bg-card p-5 transform-gpu transition-all hover:-translate-y-0.5 hover:bg-secondary/40 hover:shadow-md">
      {preview ? (
        <Image
          src={preview.src}
          alt={preview.alt}
          width={1140}
          height={740}
          sizes="(max-width: 767px) 95vw, (max-width: 1023px) 45vw, 32vw"
          className="mb-4 h-auto w-full rounded-md border"
        />
      ) : null}
      <div className="flex items-start gap-4">
        {image ? (
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border">
            {/* Light mode icon */}
            <Image
              src={image}
              alt=""
              sizes="56px"
              fill
              className={imageDark ? "object-contain p-2 dark:hidden" : "object-contain p-2"}
            />
            {/* Dark mode icon (optional) */}
            {imageDark ? (
              <Image
                src={imageDark}
                alt=""
                sizes="56px"
                fill
                className="hidden object-contain p-2 dark:block"
              />
            ) : null}
          </div>
        ) : null}
        <div>
          <h3 className="text-lg font-semibold leading-tight">{title}</h3>
          <p className="mt-1 text-sm text-foreground/70">{description}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-foreground/60">
        {technologies.map((t) => (
          <span key={t} className="rounded-md border px-2 py-1">
            {t}
          </span>
        ))}
      </div>

      {(githubUrl || liveUrl || caseStudySlug) && (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          {githubUrl ? (
            <Link
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              View on GitHub
            </Link>
          ) : null}
          {liveUrl ? (
            <Link
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              {liveLabel ?? "Live Demo"}
            </Link>
          ) : null}
          {caseStudySlug ? (
            <Link
              href={`/projects/${caseStudySlug}`}
              aria-label={`Read the ${title} case study`}
              className="text-primary underline-offset-4 hover:underline"
            >
              Read case study
            </Link>
          ) : null}
        </div>
      )}
    </div>
  );
}
