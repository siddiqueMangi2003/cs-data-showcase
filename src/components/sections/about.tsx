import { Badge } from "@/components/ui/badge";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C++", "PHP"],
  },
  {
    title: "AI & Data",
    skills: ["Machine Learning", "PyTorch", "HuggingFace", "Pandas", "scikit-learn", "LLM APIs"],
  },
  {
    title: "Software Engineering",
    skills: ["React", "Next.js", "Node.js", "FastAPI", "PostgreSQL", "Docker", "AWS"],
  },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border/50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
              About me
            </span>
            <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              Code, data, and curiosity
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I completed my BSc in Computer Science in 2025 and began an MSc in Data Science at
                the University of Padova the same year. I enjoy taking projects from requirements
                and data preparation through implementation, testing, and deployment.
              </p>
              <p>
                My experience spans backend services, REST APIs, databases, full-stack applications,
                machine learning, and cloud deployment. I&apos;m especially interested in roles
                where software engineering and data-driven systems meet.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border/50 pt-8">
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">7+</p>
                <p className="mt-1 text-sm text-muted-foreground">Projects</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">2</p>
                <p className="mt-1 text-sm text-muted-foreground">Focus areas</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">MSc</p>
                <p className="mt-1 text-sm text-muted-foreground">Data Science</p>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                  {group.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 text-sm font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
