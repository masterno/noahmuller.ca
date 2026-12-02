import { projects } from "../../lib/projectsData";
import { ProjectCard } from "../../components/ProjectCard";

export default function ProjectsPage() {
  return (
    <section className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold tracking-tight">Projects & Portfolio</h1>
      <p className="mt-4 max-w-prose text-foreground/70">
        Three projects bring together my work in rehab, coaching, and education. Earlier case
        studies and software experiments are collected below.
      </p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold tracking-tight">Selected work</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((p) => p.featured)
            .map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">
          Earlier health technology projects
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects
            .filter((p) => !p.featured && p.category === "health")
            .map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
        </div>
      </section>

      {/* Additional Technology Projects & Explorations */}
      <div className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">
          Explorations in software development
        </h2>
        <p className="mt-2 max-w-prose text-sm text-foreground/70">
          Broader experiments that show technical curiosity and range.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {projects
            .filter((p) => p.category === "tech")
            .map((p) => (
              <ProjectCard key={p.title} {...p} />
            ))}
        </div>
      </div>
    </section>
  );
}
