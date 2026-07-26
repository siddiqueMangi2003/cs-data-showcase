import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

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
      {/* Background image */}
      <img
        src={heroBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        aria-hidden="true"
        width={1024}
        height={1024}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/0 via-background/60 to-background" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          CS Graduate & Data Scientist
        </span>

        <h1 className="mt-6 font-serif text-5xl font-medium leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Hi, I&apos;m <span className="text-primary">Your Name</span>
        </h1>

        <p className="mt-6 text-balance text-lg leading-relaxed text-muted-foreground sm:text-xl">
          I build clean software and turn raw data into useful insights. Whether it&apos;s a full-stack app or an end-to-end ML pipeline, I love solving problems that sit at the intersection of code and data.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <a href="#work" onClick={(e) => handleScroll(e, "#work")}>
              View my work
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href="#contact" onClick={(e) => handleScroll(e, "#contact")}>
              Get in touch
            </a>
          </Button>
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="mailto:hello@example.com"
            className="text-muted-foreground transition-colors hover:text-foreground"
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
