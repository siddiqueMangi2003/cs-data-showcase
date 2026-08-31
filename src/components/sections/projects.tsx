import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { projects, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

const categories: { value: ProjectCategory; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "automation", label: "Automation" },
  { value: "data-science", label: "Data Science" },
  { value: "software", label: "Software / CS" },
];

export function Projects() {
  const [active, setActive] = useState<ProjectCategory>("all");

  const filtered = active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="work"
      className="scroll-mt-24 border-y border-border/60 bg-card/45 px-6 py-28 backdrop-blur-sm"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              Portfolio
            </span>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              Selected work
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Selected products across applied AI, backend engineering, data science, and
              interactive software—built to solve concrete problems.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActive(cat.value)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                active === cat.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
