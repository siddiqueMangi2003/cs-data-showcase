import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Your Name — CS & Data Science Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of a Computer Science graduate and data scientist. Showcasing software engineering and data science projects.",
      },
      {
        property: "og:title",
        content: "Your Name — CS & Data Science Portfolio",
      },
      {
        property: "og:description",
        content:
          "Portfolio of a Computer Science graduate and data scientist. Showcasing software engineering and data science projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
