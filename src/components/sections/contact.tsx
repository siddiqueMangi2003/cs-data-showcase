import { Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          Contact
        </span>
        <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          Let&apos;s work together
        </h2>
        <p className="mt-3 text-muted-foreground">
          I&apos;m open to internships, junior roles, and freelance projects in software engineering or data science.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl">
        <Card className="border-border bg-card">
          <CardHeader className="text-center">
            <CardTitle className="font-serif text-2xl text-card-foreground">
              Say hello
            </CardTitle>
            <CardDescription>
              The fastest way to reach me is by email.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <a href="mailto:hello@example.com" className="gap-2">
                <Mail className="h-4 w-4" />
                hello@example.com
              </a>
            </Button>

            <div className="flex items-center gap-4">
              <Button asChild variant="outline" size="icon" aria-label="GitHub">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="icon" aria-label="LinkedIn">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
