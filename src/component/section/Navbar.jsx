import { useEffect, useState } from "react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const resumeHref = "/Mubashir-khan.pdf";

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window) || sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const getLinkClass = (id) =>
    `nav-link ${activeSection === id ? "nav-link-active" : ""}`;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
      <nav aria-label="Main navigation" className="nav-shell mx-auto flex h-[68px] max-w-6xl items-center justify-between px-3 sm:h-[72px] sm:px-5">
        <a href="#home" onClick={closeMenu} className="group inline-flex min-w-0 items-center gap-2.5 sm:gap-3" aria-label="Mubashir Khan home">
          <span className="nav-mark grid h-10 w-10 shrink-0 place-items-center rounded-xl font-mono text-sm font-bold text-teal-100">
            MK
          </span>
          <span className="truncate text-sm font-semibold tracking-wide text-white sm:text-base">Mubashir Khan</span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={closeMenu}
              className={getLinkClass(item.id)}
            >
              {item.name}
            </a>
          ))}
          <a href={resumeHref} download="Mubashir-Khan-Resume.pdf" className="nav-resume ml-2">
            Resume <span aria-hidden="true">{"\u2193"}</span>
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a href={resumeHref} download="Mubashir-Khan-Resume.pdf" className="nav-resume nav-resume-mobile">
            CV
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="nav-menu-button grid h-10 w-10 place-items-center rounded-xl text-slate-100"
          >
            <span className="text-xl leading-none" aria-hidden="true">{menuOpen ? "\u00d7" : "\u2630"}</span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        className={`nav-mobile-panel absolute left-3 right-3 top-[calc(100%+0.5rem)] mx-auto max-w-6xl p-2 transition duration-200 sm:left-5 sm:right-5 lg:hidden ${
          menuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="flex flex-col gap-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={closeMenu}
              tabIndex={menuOpen ? 0 : -1}
              className={getLinkClass(item.id)}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};
