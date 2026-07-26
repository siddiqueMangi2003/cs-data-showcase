import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden border-border bg-card transition-shadow duration-300 hover:shadow-lg">
      <div className="aspect-video overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          width={1024}
          height={768}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="text-xs capitalize">
            {project.category.replace("-", " ")}
          </Badge>
        </div>
        <h3 className="mt-2 font-serif text-xl font-medium leading-tight text-card-foreground">
          {project.title}
        </h3>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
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
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="gap-1.5"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live demo
            </a>
          </Button>
        )}
        {project.githubUrl && (
          <Button asChild variant="outline" size="sm">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="gap-1.5"
            >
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
