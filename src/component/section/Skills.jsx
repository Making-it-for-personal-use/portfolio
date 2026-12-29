import { RevealOnScroll } from "../Revealonscroll";

const skillGroups = [
  {
    number: "01",
    title: "Full-stack development",
    description: "Building web apps across the frontend, server, and data layer.",
    skills: ["MERN Stack", "React", "Node.js", "Express.js", "MongoDB", "Laravel", "PHP", "MySQL", "REST APIs"],
  },
  {
    number: "02",
    title: "Systems, infrastructure & DevOps",
    description: "Working with IT systems and the infrastructure behind applications.",
    skills: ["IT Systems Engineering", "Infrastructure", "DevOps", "Docker (Basic)"],
  },
  {
    number: "03",
    title: "Frontend & developer tools",
    description: "Creating responsive interfaces and supporting them with practical tools.",
    skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap", "Git", "GitHub", "Axios"],
  },
];

export const Skills = () => (
  <section id="skills" className="scroll-mt-24 border-y border-white/[0.07] bg-white/[0.018] px-5 py-20 sm:px-8 sm:py-24">
    <div className="mx-auto max-w-6xl">
      <RevealOnScroll>
        <header className="mb-9 max-w-2xl sm:mb-12">
          <p className="eyebrow">Skills &amp; tools</p>
          <h2 className="section-heading mt-3">The tools behind the work.</h2>
          <p className="mt-4 text-base leading-7 text-slate-300">
            A mix of full-stack development and hands-on systems experience.
          </p>
        </header>
      </RevealOnScroll>

      <div className="grid gap-4 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <RevealOnScroll key={group.number} delay={index * 100} className="reveal-card">
            <article className="skill-card h-full rounded-2xl border border-white/[0.08] bg-[#0b1927]/75 p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-teal-200">{group.number}</span>
                <span className="h-px w-12 bg-gradient-to-r from-teal-200/50 to-transparent" />
              </div>
              <h3 className="mt-7 text-lg font-semibold tracking-tight text-white">{group.title}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">{group.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-lg border border-teal-100/10 bg-teal-100/[0.035] px-3 py-2 text-xs font-medium text-teal-50/90">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </div>
  </section>
);
