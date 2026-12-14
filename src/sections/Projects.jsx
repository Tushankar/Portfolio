import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

import { myProjects } from "../constants/index.js";
import SectionHeader from "../components/SectionHeader.jsx";
import PhoneShowcase from "../components/PhoneShowcase.jsx";
import ScreenGallery from "../components/ScreenGallery.jsx";

const projectCount = myProjects.length;
const pad = (n) => String(n).padStart(2, "0");
const hostOf = (url) => {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
};
// Top padding of a chapter, so a jump lands on its content rather than its spacing.
const chapterPad = (el) => parseFloat(getComputedStyle(el).paddingTop) || 0;
const slug = (p) => `project-${p.shortName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

// A browser window that fills its card, playing a short screen recording of the product.
const BrowserPreview = ({ project }) => (
  <div className="bg-zinc-900">
    <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
      <div className="flex gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="mx-auto max-w-[70%] truncate rounded-md bg-zinc-800/80 px-3 py-1 text-center text-xs text-zinc-400">
        {hostOf(project.href) || project.shortName}
      </div>
      <div className="w-[3.25rem]" />
    </div>
    <video
      key={project.texture}
      src={project.texture}
      poster={project.screens?.[0]?.src}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className="block aspect-[3/2] w-full bg-black object-cover"
    />
  </div>
);

const Preview = ({ project }) => (
  <div className="card overflow-hidden">
    {project.kind === "mobile" ? (
      <PhoneShowcase screens={project.screens} accent={project.accent} />
    ) : (
      <BrowserPreview project={project} />
    )}
  </div>
);

// One project chapter. Its content drifts up a little slower than the page (parallax)
// and fades in as it arrives.
const ProjectChapter = ({ project, index, onActive }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [28, -28]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && onActive(index),
      { rootMargin: "-45% 0px -45% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [index, onActive]);

  const isMobileApp = project.kind === "mobile";

  return (
    <article ref={ref} id={slug(project)} className="py-14 lg:py-20">
      {/* On small screens the preview sits inline above the text */}
      <motion.div
        className="mb-8 lg:hidden"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Preview project={project} />
      </motion.div>

      <motion.div style={{ y }} className="will-change-transform">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm tabular-nums text-zinc-600">
            {pad(index + 1)} <span className="mx-1">/</span> {pad(projectCount)}
          </p>

          <img
            src={project.logo}
            alt={`${project.shortName} logo`}
            className={`mt-6 ${
              project.logoWide ? "h-8 w-auto max-w-[10rem] object-contain" : "h-12 w-12 rounded-xl object-contain"
            }`}
          />

          <p className="eyebrow mt-6">
            {project.category}
            <span className="mx-2 opacity-40">/</span>
            <span className={project.status === "Live" ? "text-emerald-400/90" : "text-zinc-400"}>{project.status}</span>
          </p>

          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">{project.title}</h3>
          {project.role && <p className="mt-2 text-sm text-zinc-500">{project.role}</p>}

          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-zinc-400">
            <p>{project.desc}</p>
            <p>{project.subdesc}</p>
          </div>

          {project.highlights && (
            <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {project.highlights.map((point) => (
                <li key={point} className="flex gap-2.5 text-sm text-zinc-300">
                  <Check size={16} className="mt-0.5 shrink-0 text-zinc-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-8">
            {project.href ? (
              <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                {project.cta ?? "Visit live site"} <ArrowUpRight size={16} />
              </a>
            ) : (
              <p className="text-sm text-zinc-400">
                <span className="font-medium text-zinc-200">{project.cta ?? "Coming soon"}</span>
                {project.comingSoonNote && <span className="mt-1 block text-zinc-500">{project.comingSoonNote}</span>}
              </p>
            )}
          </div>

          {project.screens && (
            <div className="mt-10">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-sm font-medium text-zinc-200">Inside {project.shortName}</p>
                <p className="text-sm text-zinc-500">{project.screens.length} screens</p>
              </div>
              <ScreenGallery screens={project.screens} isMobile={isMobileApp} />
            </div>
          )}
        </motion.div>
      </motion.div>
    </article>
  );
};

const Projects = () => {
  const [active, setActive] = useState(0);
  const [navH, setNavH] = useState(68);
  const project = myProjects[active];

  // The chapter bar tucks exactly under the fixed navbar, whatever its height.
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const measure = () => setNavH(header.getBoundingClientRect().height);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  const goTo = (i) => {
    const el = document.getElementById(slug(myProjects[i]));
    if (!el) return;
    // Land with the chapter's first line just under the project bar.
    const y = el.getBoundingClientRect().top + window.scrollY + chapterPad(el) - (navH + 53) - 32;
    if (window.__lenis) window.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <section id="projects" className="section">
      <div className="page">
        <SectionHeader eyebrow="Selected work" title="Products I've built and shipped">
          Production web platforms and mobile apps — from first commit to live users. Scroll through each one.
        </SectionHeader>

        {/* Chapter bar: follows the scroll and shows which project you're on */}
        <div
          className="sticky z-30 -mx-5 mt-10 border-b border-white/[0.08] bg-[#010103]/95 px-5 backdrop-blur-md sm:-mx-10 sm:px-10"
          style={{ top: navH }}
        >
          <div className="flex items-center gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Projects">
            {myProjects.map((p, i) => (
              <button
                key={p.title}
                role="tab"
                aria-selected={i === active}
                onClick={() => goTo(i)}
                className={`relative shrink-0 py-4 text-sm transition-colors ${
                  i === active ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {p.shortName}
                {i === active && (
                  <motion.span
                    layoutId="project-underline"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            ))}
            <span className="ml-auto hidden shrink-0 text-sm tabular-nums text-zinc-500 sm:block">
              {pad(active + 1)} / {pad(projectCount)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-2">
          {/* Chapters scroll on the left */}
          <div className="min-w-0">
            {myProjects.map((p, i) => (
              <ProjectChapter key={p.title} project={p} index={i} onActive={setActive} />
            ))}
          </div>

          {/* The preview stays put on the right and changes as each chapter takes over */}
          <div className="hidden min-w-0 lg:block">
            <div className="sticky pt-6" style={{ top: navH + 53 }}>
              <div className="relative w-full">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, y: 60, scale: 0.96, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -60, scale: 0.96, filter: "blur(6px)" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full"
                  >
                    <Preview project={project} />
                  </motion.div>
                </AnimatePresence>

                {/* progress dots */}
                <div className="mt-6 flex justify-center gap-2">
                  {myProjects.map((p, i) => (
                    <button
                      key={p.title}
                      onClick={() => goTo(i)}
                      aria-label={`Go to ${p.shortName}`}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        i === active ? "w-8 bg-white" : "w-1.5 bg-zinc-700 hover:bg-zinc-500"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
