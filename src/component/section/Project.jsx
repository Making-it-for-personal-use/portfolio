import { RevealOnScroll } from "../Revealonscroll";

const projects = [
  {
    number: "01",
    title: "Fitness Tracking System",
    category: "Full-stack application",
    description:
      "A fitness tracking platform for recording workouts, setting goals, logging measurements, and following progress in a responsive dashboard.",
    tech: ["React", "Laravel", "MySQL", "Tailwind CSS"],
    github: "https://github.com/mubashir-jpg/fitness-Tracking-system",
    visual: "fitness",
    featured: true,
  },
  {
    number: "02",
    title: "React + Laravel CRUD",
    category: "Full-stack application",
    description:
      "A full-stack posts application with Laravel API endpoints and a React interface for creating, viewing, and updating data through Axios.",
    tech: ["React", "Laravel", "Axios", "REST API"],
    github: "https://github.com/mubashir-jpg/CRUD-operation-using-React-and-Laravel",
    visual: "crud",
  },
  {
    number: "03",
    title: "E-commerce UI",
    category: "Frontend experience",
    description:
      "A responsive e-commerce interface with dark mode, built to present a clear shopping experience across screen sizes.",
    tech: ["React", "JavaScript", "CSS"],
    github: "https://github.com/mubashir-jpg/E-commerce-UI",
    visual: "commerce",
  },
];

const ProjectArtwork = ({ type, number }) => {
  const labels = {
    fitness: ["FITNESS / OVERVIEW", "Weekly activity", "Goal progress"],
    crud: ["CONTENT / MANAGER", "Posts", "Create / Update / Delete"],
    commerce: ["STORE / EXPERIENCE", "Discover products", "Dark mode UI"],
  }[type];

  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-52 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0c111c] p-5 sm:min-h-60 sm:p-7"
    >
      <div className="absolute -right-12 -top-20 h-48 w-48 rounded-full bg-teal-500/20 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-40 w-40 rounded-full bg-teal-300/10 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <span className="text-[10px] font-semibold tracking-[0.22em] text-teal-100/80">
          {labels[0]}
        </span>
        <span className="font-mono text-xs text-white/40">/{number}</span>
      </div>
      <div className="relative mt-10">
        <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          {labels[1]}
        </p>
        {type === "fitness" && (
          <div className="mt-5 flex items-end gap-2" aria-hidden="true">
            {[35, 58, 42, 76, 54, 90, 66, 48, 78, 60, 96, 70].map((height, index) => (
              <span
                key={`${height}-${index}`}
                className={`w-full max-w-3 rounded-t-sm ${index === 10 ? "bg-teal-200" : "bg-teal-300/40"}`}
                style={{ height: `${height * 0.45}px` }}
              />
            ))}
          </div>
        )}
        {type === "crud" && (
          <div className="mt-5 space-y-2" aria-hidden="true">
            {["w-full", "w-4/5", "w-11/12"].map((width, index) => (
              <div key={width} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.035] px-3 py-2">
                <span className="h-2 w-2 rounded-full bg-teal-200/80" />
                <span className={`h-1.5 ${width} rounded bg-teal-100/25`} />
                <span className="text-[9px] text-gray-500">0{index + 1}</span>
              </div>
            ))}
          </div>
        )}
        {type === "commerce" && (
          <div className="mt-5 grid grid-cols-3 gap-2" aria-hidden="true">
            {["bg-teal-300/15", "bg-teal-200/10", "bg-sky-300/15"].map((tone, index) => (
              <div key={tone} className="rounded-lg border border-white/10 bg-white/[0.035] p-2">
                <div className={`h-12 rounded-md ${tone}`} />
                <div className="mt-2 h-1.5 w-4/5 rounded bg-white/30" />
                <div className="mt-1 h-1.5 w-2/5 rounded bg-teal-200/50" />
                <span className="sr-only">Product preview {index + 1}</span>
              </div>
            ))}
          </div>
        )}
        <p className="mt-3 text-xs text-gray-400">{labels[2]}</p>
      </div>
    </div>
  );
};

const ProjectCard = ({ project }) => (
  <article
    className={`group flex h-full flex-col rounded-3xl border border-white/[0.09] bg-white/[0.025] p-3 transition duration-300 hover:-translate-y-1 hover:border-teal-200/25 hover:bg-white/[0.045] ${
      project.featured ? "lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:gap-5" : ""
    }`}
  >
    <div className={project.featured ? "lg:order-2" : ""}>
      <ProjectArtwork type={project.visual} number={project.number} />
    </div>
    <div className={`flex flex-1 flex-col px-3 pb-4 pt-5 sm:px-5 ${project.featured ? "lg:justify-center lg:py-8" : ""}`}>
      <div className="mb-3 flex items-center gap-2 text-xs font-medium text-teal-200">
        <span className="h-1.5 w-1.5 rounded-full bg-teal-200" />
        {project.category}
      </div>
      <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
        {project.title}
      </h3>
      <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
        {project.description}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
        {project.tech.map((technology) => (
          <li
            key={technology}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-gray-300"
          >
            {technology}
          </li>
        ))}
      </ul>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg text-sm font-semibold text-white transition-colors hover:text-teal-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200"
        aria-label={`View ${project.title} source code on GitHub (opens in a new tab)`}
      >
        View source code
        <span aria-hidden="true" className="text-lg transition-transform group-hover:translate-x-1">{"\u2197"}</span>
      </a>
    </div>
  </article>
);

export const Project = () => (
  <section id="projects" className="min-h-screen scroll-mt-24 px-5 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-36">
    <div className="mx-auto max-w-6xl">
      <header className="mb-10 max-w-2xl sm:mb-14">
        <p className="eyebrow mb-3">
          Selected work
        </p>
        <h1 className="section-heading max-w-3xl text-4xl sm:text-5xl">
          Projects built to solve real problems.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          A selection of full-stack applications and frontend work, built with a focus on useful features and clear interfaces.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <RevealOnScroll
            key={project.number}
            delay={index * 100}
            className={`reveal-card ${project.featured ? "lg:col-span-2" : ""}`}
          >
            <ProjectCard project={project} />
          </RevealOnScroll>
        ))}
      </div>

      <RevealOnScroll delay={250} className="reveal-card">
      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:flex-row sm:items-center sm:p-7">
        <div>
          <h2 className="font-semibold text-white">Explore more on GitHub</h2>
          <p className="mt-1 text-sm text-gray-400">Browse repositories and source code.</p>
        </div>
        <a
          href="https://github.com/mubashir-jpg"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition hover:border-teal-200/50 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-200"
        >
          GitHub profile <span aria-hidden="true">{"\u2197"}</span>
        </a>
      </div>
      </RevealOnScroll>
    </div>
  </section>
);
