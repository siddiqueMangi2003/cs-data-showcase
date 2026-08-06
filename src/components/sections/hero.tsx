import { Github, Linkedin, Mail, ChevronDown, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/0 via-background/60 to-background"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-primary/25 bg-card/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-sm backdrop-blur">
          MSc Data Science Student &amp; Software Developer
        </span>

        <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Building useful systems at the intersection of{" "}
          <span className="text-primary">software and data.</span>
        </h1>

        <p className="mt-6 text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
          I&apos;m Muhammad Siddique, a software developer and MSc Data Science student creating
          reliable backend systems, full-stack products, and applied AI experiences.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href="#work" onClick={(e) => handleScroll(e, "#work")}>
              View my work
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="/Muhammad-Siddique-CV.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download CV
            </a>
          </Button>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <a
            href="https://github.com/siddiqueMangi2003"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border bg-card/70 p-3 text-muted-foreground shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-siddique-aaa173252"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border bg-card/70 p-3 text-muted-foreground shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:siddiquemangi06@gmail.com"
            className="rounded-full border border-border bg-card/70 p-3 text-muted-foreground shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>

      <a
        href="#work"
        onClick={(e) => handleScroll(e, "#work")}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Scroll to work"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
