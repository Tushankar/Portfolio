import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";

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

// A plain browser window playing a short screen recording of the product.
const BrowserPreview = ({ project }) => (
  <div className="flex h-full flex-col justify-center p-4 sm:p-8">
    <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl shadow-black/50">
      <div className="flex items-center gap-3 border-b border-white/[0.06] bg-zinc-900 px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <div className="mx-auto max-w-[70%] truncate rounded-md bg-zinc-800/80 px-3 py-1 text-center text-xs text-zinc-400">
          {hostOf(project.href) || project.shortName}
        </div>
        <div className="w-10" />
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
  </div>
);

const Projects = () => {
  const [index, setIndex] = useState(0);
  const project = myProjects[index];
  const isMobileApp = project.kind === "mobile";
  const step = (dir) => setIndex((i) => (i + dir + projectCount) % projectCount);

  return (
    <section id="projects" className="section">
      <div className="page">
        <SectionHeader
          eyebrow="Selected work"
          title="Products I've built and shipped"
          aside={
            <div className="flex items-center gap-3">
              <span className="text-sm tabular-nums text-zinc-500">
                {pad(index + 1)} / {pad(projectCount)}
              </span>
              <button className="arrow-btn" onClick={() => step(-1)} aria-label="Previous project">
                <ArrowLeft size={16} />
              </button>
              <button className="arrow-btn" onClick={() => step(1)} aria-label="Next project">
                <ArrowRight size={16} />
              </button>
            </div>
          }
        >
          Production web platforms and mobile apps — from first commit to live users.
        </SectionHeader>

        {/* Project tabs */}
        <div
          className="mt-10 flex gap-6 overflow-x-auto border-b border-white/[0.08] scrollbar-thin"
          role="tablist"
          aria-label="Projects"
        >
          {myProjects.map((p, i) => (
            <button
              key={p.title}
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={`-mb-px shrink-0 border-b-2 pb-3 text-sm transition-colors ${
                i === index
                  ? "border-white text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              }`}
            >
              {p.shortName}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {/* Details */}
              <div className="card flex flex-col p-6 sm:p-8">
                <img
                  src={project.logo}
                  alt={`${project.shortName} logo`}
                  className={
                    project.logoWide
                      ? "h-8 w-auto max-w-[10rem] self-start object-contain"
                      : "h-12 w-12 rounded-xl object-contain"
                  }
                />

                <p className="eyebrow mt-6">
                  {project.category}
                  <span className="mx-2 opacity-40">/</span>
                  <span className={project.status === "Live" ? "text-emerald-400/90" : "text-zinc-400"}>
                    {project.status}
                  </span>
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">{project.title}</h3>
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

                <div className="mt-auto pt-8">
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      {project.cta ?? "Visit live site"} <ArrowUpRight size={16} />
                    </a>
                  ) : (
                    <p className="text-sm text-zinc-400">
                      <span className="font-medium text-zinc-200">{project.cta ?? "Coming soon"}</span>
                      {project.comingSoonNote && <span className="block mt-1 text-zinc-500">{project.comingSoonNote}</span>}
                    </p>
                  )}
                </div>
              </div>

              {/* Preview: phones for mobile apps, a browser window for the web */}
              <div className="card min-h-[22rem] overflow-hidden">
                {isMobileApp ? (
                  <PhoneShowcase screens={project.screens} accent={project.accent} />
                ) : (
                  <BrowserPreview project={project} />
                )}
              </div>
            </div>

            {project.screens && (
              <div className="mt-10">
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-200">Inside {project.shortName}</p>
                  <p className="text-sm text-zinc-500">{project.screens.length} screens · click to enlarge</p>
                </div>
                <ScreenGallery screens={project.screens} isMobile={isMobileApp} />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
