import { Badge } from "@/components/ui/badge";

const skillGroups = [
  {
    title: "Languages & Tools",
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "Git", "VS Code"],
  },
  {
    title: "Data Science",
    skills: [
      "Machine Learning",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Data Visualization",
      "Jupyter",
    ],
  },
  {
    title: "Software Engineering",
    skills: ["React", "Node.js", "REST APIs", "Databases", "Testing", "DSA"],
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
                I recently completed a BSc in Computer Science and I&apos;m currently deepening my skills in data science. I enjoy the full journey of a project — from asking the right question and cleaning messy data, to training a model or shipping a feature in production.
              </p>
              <p>
                My sweet spot is at the boundary between software engineering and data science: building pipelines, creating visualizations, and writing code that is both correct and clear. I&apos;m looking for roles where I can keep learning while contributing to real problems.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border/50 pt-8">
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">6+</p>
                <p className="mt-1 text-sm text-muted-foreground">Projects</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">2</p>
                <p className="mt-1 text-sm text-muted-foreground">Focus areas</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-medium text-foreground">BSc</p>
                <p className="mt-1 text-sm text-muted-foreground">Computer Science</p>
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
