import {
  BrainCircuit,
  ExternalLink,
  FileSearch,
  Github,
  HeartPulse,
  QrCode,
  ReceiptText,
  ShieldCheck,
  Sparkles,
  Trees,
  Utensils,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

const visualConfig: Record<Project["visual"], { icon: LucideIcon; label: string; tone: string }> = {
  ai: { icon: BrainCircuit, label: "Applied AI", tone: "from-violet-400/40 to-primary/15" },
  food: { icon: Utensils, label: "Web Experience", tone: "from-amber-300/45 to-orange-400/10" },
  game: { icon: Trees, label: "Interactive Systems", tone: "from-emerald-300/35 to-primary/10" },
  health: {
    icon: HeartPulse,
    label: "Health Intelligence",
    tone: "from-rose-300/35 to-primary/10",
  },
  jobs: { icon: FileSearch, label: "Automation", tone: "from-sky-300/40 to-primary/10" },
  nlp: { icon: BrainCircuit, label: "Language Models", tone: "from-indigo-300/40 to-primary/10" },
  payments: {
    icon: ReceiptText,
    label: "Data Operations",
    tone: "from-amber-300/40 to-primary/10",
  },
  portal: { icon: ShieldCheck, label: "Secure Backend", tone: "from-cyan-300/40 to-primary/10" },
  qr: { icon: QrCode, label: "Computer Vision", tone: "from-teal-300/40 to-primary/10" },
  reviews: { icon: Sparkles, label: "AI Triage", tone: "from-fuchsia-300/40 to-primary/10" },
  resume: {
    icon: Workflow,
    label: "Document Intelligence",
    tone: "from-blue-300/40 to-primary/10",
  },
};

export function ProjectCard({ project }: ProjectCardProps) {
  const { icon: Icon, label, tone } = visualConfig[project.visual];

  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/70 bg-card/90 shadow-[0_12px_40px_oklch(0.2_0.04_250/0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_24px_55px_oklch(0.35_0.08_220/0.16)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-foreground p-5 text-white">
        <div className={`absolute inset-0 bg-gradient-to-br ${tone}`} />
        <div className="hero-grid absolute inset-0 opacity-20" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-white/10 shadow-inner backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <Icon className="h-7 w-7 text-white" strokeWidth={1.7} />
            </div>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur-sm">
              {label}
            </span>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
              Project brief
            </p>
            <p className="mt-2 max-w-[17rem] font-serif text-2xl leading-tight text-white">
              {project.title}
            </p>
          </div>
        </div>
        <Badge className="absolute bottom-4 right-4 border-white/15 bg-foreground/75 text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md hover:bg-foreground/75">
          {project.category.replace("-", " ")}
        </Badge>
      </div>
      <CardHeader className="pb-2">
        <h3 className="font-serif text-2xl font-medium leading-tight text-card-foreground transition-colors group-hover:text-primary">
          {project.title}
        </h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="text-xs font-normal text-muted-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 pt-0">
        {project.liveUrl && (
          <Button asChild variant="default" size="sm">
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="gap-1.5">
              <ExternalLink className="h-3.5 w-3.5" />
              Live demo
            </a>
          </Button>
        )}
        {project.githubUrl && (
          <Button asChild variant="outline" size="sm">
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="gap-1.5">
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          </Button>
        )}
        {project.caseStudyUrl && (
          <Button asChild variant="ghost" size="sm">
            <a href={project.caseStudyUrl}>Case study</a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
