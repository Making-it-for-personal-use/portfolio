import { RevealOnScroll } from "../Revealonscroll";

const stack = ["MongoDB", "Express", "React", "Node.js"];

const Arrow = () => <span aria-hidden="true">{"\u2197"}</span>;

export const Home = () => (
  <>
    <section id="home" className="scroll-mt-20 relative isolate overflow-hidden px-5 pb-20 pt-32 sm:px-8 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44">
      <div className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div className="hero-grid mx-auto grid w-full max-w-6xl items-center gap-12 lg:gap-16">
        <div className="hero-intro min-w-0">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-200/15 bg-teal-100/[0.04] px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-200 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-teal-300 shadow-[0_0_14px_rgba(94,234,212,0.8)]" />
            IT Systems Engineer
          </p>

          <h1 className="max-w-3xl break-words text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Hi, I&apos;m <span className="block text-teal-200">Mubashir Khan.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            I build web applications with the MERN stack and work with IT systems, infrastructure, and DevOps. I also have experience with Laravel and Docker basics.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="primary-button">
              Explore my work <Arrow />
            </a>
            <a href="#contact" className="secondary-button">
              Get in touch
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <span className="text-teal-300">{"\u2713"}</span> Currently at Mountain Tech
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
            <span>1 year MERN experience at Nexlio AI</span>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full min-w-0 max-w-[470px] lg:ml-auto">
          <div className="absolute -inset-4 rounded-[2rem] bg-teal-300/[0.06] blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#0b1927]/95 p-5 shadow-2xl shadow-black/30 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-200/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-teal-200/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-500">mubashir.dev</span>
            </div>

            <div className="py-7 font-mono text-sm sm:py-9 sm:text-base">
              <p className="text-slate-500">const developer = &#123;</p>
              <p className="mt-3 pl-4 text-slate-300">
                name: <span className="text-teal-200">&quot;Mubashir Khan&quot;</span>,
              </p>
              <p className="mt-2 pl-4 text-slate-300">
                focus: <span className="text-sky-200">&quot;Full-stack web apps&quot;</span>,
              </p>
              <p className="mt-2 pl-4 text-slate-300">stack: [</p>
              <div className="mt-2 flex flex-wrap gap-2 pl-8">
                {stack.map((item) => (
                  <span key={item} className="rounded-md border border-teal-200/10 bg-teal-100/[0.06] px-2.5 py-1.5 text-xs text-teal-100">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-3 pl-4 text-slate-300">],</p>
              <p className="mt-2 pl-4 text-slate-300">
                building: <span className="text-sky-200">&quot;Useful things for the web&quot;</span>
              </p>
              <p className="mt-3 text-slate-500">&#125;;</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-slate-500">
              <span>Based in Pakistan</span>
              <span className="inline-flex items-center gap-2 text-teal-200">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300" /> Selected work
              </span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 hidden rounded-xl border border-white/10 bg-[#102131] px-4 py-3 shadow-xl sm:block">
            <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">Recent experience</p>
            <p className="mt-1 text-sm font-semibold text-white">Nexlio AI <span className="font-normal text-slate-400">/ 1 year</span></p>
          </div>
        </div>
      </div>
    </section>

    <section className="border-y border-white/[0.07] bg-white/[0.018] px-5 py-6 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Tools I work with</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-slate-300 sm:gap-x-8">
          {["React", "Node.js", "Express", "MongoDB", "Laravel", "Infrastructure", "DevOps", "Docker (Basic)"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>

    <section className="px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-heading mt-3">A few things I&apos;ve built.</h2>
          </div>
          <a href="#projects" className="text-sm font-semibold text-teal-200 transition hover:text-white">
            View all projects <span aria-hidden="true">{"\u2192"}</span>
          </a>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: "Fitness Tracking System", type: "Full-stack", text: "Workout logging, goals, measurements, and progress tracking.", href: "https://github.com/mubashir-jpg/fitness-Tracking-system", code: "01" },
            { title: "React + Laravel CRUD", type: "Full-stack", text: "A posts interface connected to Laravel API endpoints.", href: "https://github.com/mubashir-jpg/CRUD-operation-using-React-and-Laravel", code: "02" },
            { title: "E-commerce UI", type: "Frontend", text: "A responsive storefront interface with dark mode.", href: "https://github.com/mubashir-jpg/E-commerce-UI", code: "03" },
          ].map((project, index) => (
            <RevealOnScroll key={project.code} delay={index * 90} className="reveal-card">
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="project-teaser group">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-teal-200">{project.code} / {project.type}</span>
                  <Arrow />
                </div>
                <div className="my-8 flex h-28 items-end gap-2 overflow-hidden rounded-xl border border-white/[0.06] bg-[#091521] px-4 pb-3 pt-5" aria-hidden="true">
                  {[34, 52, 42, 70, 56, 92, 64, 80, 48, 68, 88, 60].map((height, index) => <span key={index} className={`w-full max-w-5 rounded-t-sm ${index === 5 ? "bg-teal-200" : "bg-teal-200/25"}`} style={{ height: `${height}%` }} />)}
                </div>
                <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{project.text}</p>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  </>
);
