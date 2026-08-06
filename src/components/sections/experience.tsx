const experience = [
  {
    organization: "Devlogic",
    role: "Software Developer (Intern to Junior)",
    location: "Lahore, Pakistan / Remote",
    dates: "Aug 2023 – Jan 2025",
    summary:
      "Developed backend services, REST APIs, authentication flows, database-backed workflows, and internal tools using Node.js, Express, Python, SQL, PostgreSQL, MySQL, and Supabase.",
  },
  {
    organization: "Eötvös Loránd University — Faculty of Informatics",
    role: "Object-Oriented Programming Instructor",
    location: "Budapest, Hungary",
    dates: "Feb 2025 – Jul 2025",
    summary:
      "Taught Java and object-oriented programming to 16 undergraduate students, covering UML, MVC, layered architecture, REST API concepts, clean code, and modular design.",
  },
];

const education = [
  {
    school: "University of Padova",
    degree: "Master of Science in Data Science",
    dates: "2025 – Present",
    detail: "Current grade: 27.75/30",
  },
  {
    school: "Eötvös Loránd University (ELTE)",
    degree: "Bachelor of Science in Computer Science",
    dates: "Sep 2022 – 2025",
    detail: "GPA: 4.62/5.0 · Stipendium Hungaricum Merit Scholarship",
  },
];

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-border/50 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <div>
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Experience
          </span>
          <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground">
            Building and teaching
          </h2>
          <div className="mt-8 space-y-8">
            {experience.map((item) => (
              <article key={item.organization} className="border-l-2 border-primary/40 pl-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row">
                  <h3 className="font-semibold text-foreground">{item.organization}</h3>
                  <span className="text-sm text-muted-foreground">{item.dates}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-primary">{item.role}</p>
                <p className="text-sm text-muted-foreground">{item.location}</p>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
        <div>
          <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Education
          </span>
          <h2 className="mt-2 font-serif text-4xl font-medium tracking-tight text-foreground">
            Computer science to data science
          </h2>
          <div className="mt-8 space-y-6">
            {education.map((item) => (
              <article key={item.school} className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-col justify-between gap-1 sm:flex-row">
                  <h3 className="font-semibold text-card-foreground">{item.school}</h3>
                  <span className="text-sm text-muted-foreground">{item.dates}</span>
                </div>
                <p className="mt-2 text-primary">{item.degree}</p>
                <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
