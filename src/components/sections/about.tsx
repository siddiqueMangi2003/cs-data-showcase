import { Badge } from "@/components/ui/badge";
import { GraduationCap, ImagePlus } from "lucide-react";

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
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="relative mx-auto w-full max-w-sm lg:mx-0">
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-accent/25 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-foreground via-foreground to-primary shadow-[0_28px_70px_oklch(0.2_0.05_250/0.22)]">
              <div className="hero-grid absolute inset-0 opacity-25" />
              <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(circle_at_50%_20%,oklch(0.72_0.12_195/0.35),transparent_58%)]" />
              <div className="relative flex h-full flex-col items-center justify-center px-8 text-center text-white">
                <div className="grid h-24 w-24 place-items-center rounded-full border border-white/20 bg-white/10 shadow-inner backdrop-blur-sm">
                  <GraduationCap className="h-11 w-11" strokeWidth={1.5} />
                </div>
                <p className="mt-6 font-serif text-3xl leading-tight">Graduation portrait</p>
                <p className="mt-3 max-w-56 text-sm leading-relaxed text-white/65">
                  Your photograph will appear here in the final portfolio.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-white/80 backdrop-blur-sm">
                  <ImagePlus className="h-3.5 w-3.5" />
                  Photo placeholder
                </span>
              </div>
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-white/15 bg-foreground/60 px-4 py-3 text-xs text-white/80 backdrop-blur-lg">
                <span>BSc Computer Science</span>
                <span className="font-semibold text-accent">2025</span>
              </div>
            </div>
            <div className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 text-xs text-muted-foreground shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Replaceable with one portrait file later
            </div>
          </div>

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
            <div className="mt-10 grid gap-6 border-t border-border/50 pt-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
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
      </div>
    </section>
  );
}
