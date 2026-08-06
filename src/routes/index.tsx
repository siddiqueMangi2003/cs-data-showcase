import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Muhammad Siddique — Software & Data Science Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Muhammad Siddique, an MSc Data Science student and software developer building backend, full-stack, and AI applications.",
      },
      { property: "og:title", content: "Muhammad Siddique — Software & Data Science Portfolio" },
      {
        property: "og:description",
        content:
          "Backend, full-stack, machine learning, and data science projects by Muhammad Siddique.",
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
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
