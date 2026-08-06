import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border/70 bg-card/90 shadow-[0_12px_40px_oklch(0.2_0.04_250/0.08)] backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/45 hover:shadow-[0_24px_55px_oklch(0.35_0.08_220/0.16)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-foreground">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          width={1586}
          height={1000}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent" />
        <Badge className="absolute left-4 top-4 border-white/15 bg-foreground/75 text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md hover:bg-foreground/75">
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
