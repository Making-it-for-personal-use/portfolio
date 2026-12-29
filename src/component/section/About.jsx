import { RevealOnScroll } from "../Revealonscroll";

const experience = [
  {
    role: "IT Systems Engineer",
    company: "Mountain Tech",
    length: "Current",
    details: "Working across IT systems engineering, infrastructure, and DevOps.",
    mode: "Current role",
  },
  {
    role: "MERN Stack Developer",
    company: "Nexlio AI",
    length: "1 year",
    details: "Worked with the MERN stack on web application development.",
    mode: "Professional experience",
  },
  {
    role: "Software Development Experience",
    company: "Ashafaq Al Xardar Software House",
    length: "6 months",
    details: "Worked remotely with a software house based in Karachi, Pakistan.",
    mode: "Remote | Karachi, Pakistan",
  },
];

export const About = () => (
  <section id="about" className="scroll-mt-24 px-5 pb-20 pt-32 sm:px-8 sm:pb-28 sm:pt-36">
    <div className="mx-auto max-w-5xl">
      <RevealOnScroll>
        <header className="max-w-3xl">
          <p className="eyebrow">A little about me</p>
          <h2 className="section-heading mt-3 text-4xl sm:text-5xl">Building useful, considered web experiences.</h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            I&apos;m Mubashir Khan, a developer with professional MERN stack experience and a current role in IT systems engineering. My work spans web applications, infrastructure, and DevOps.
          </p>
        </header>
      </RevealOnScroll>

      <section className="mt-14 max-w-4xl" aria-labelledby="experience-heading">
        <RevealOnScroll>
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 id="experience-heading" className="text-xl font-semibold tracking-tight text-white sm:text-2xl">Experience</h2>
            <span className="text-xs font-medium uppercase tracking-[0.14em] text-slate-500">Selected roles</span>
          </div>
        </RevealOnScroll>

        <div className="relative space-y-4 before:absolute before:bottom-7 before:left-[17px] before:top-7 before:w-px before:bg-gradient-to-b before:from-teal-200/50 before:to-white/5">
          {experience.map((item, index) => (
            <RevealOnScroll key={item.company} delay={index * 90} className="reveal-card">
              <article className="experience-card relative rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 pl-12 sm:p-6 sm:pl-14">
                <span className="absolute left-[11px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#07111c] bg-teal-200 shadow-[0_0_0_1px_rgba(153,246,228,0.5)]" />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                    <p className="mt-1 text-sm font-medium text-teal-200">{item.company}</p>
                  </div>
                  <span className="w-fit rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{item.length}</span>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">{item.details}</p>
                <p className="mt-3 text-xs text-slate-500">{item.mode}</p>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll delay={experience.length * 90} className="reveal-card">
          <section className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 sm:p-6" aria-labelledby="education-heading">
            <p className="eyebrow">Education</p>
            <h2 id="education-heading" className="mt-3 text-lg font-semibold text-white">B.S. in Computer Science</h2>
            <p className="mt-1 text-sm text-slate-300">Abdul Wali Khan University Mardan</p>
            <p className="mt-2 text-sm text-slate-500">Graduated 2025</p>
          </section>
        </RevealOnScroll>
      </section>
    </div>
  </section>
);
