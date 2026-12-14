import { useEffect, useRef, useState } from "react";
import Globe from "react-globe.gl";
import { ArrowRight, Briefcase, Check, Copy, GraduationCap, Languages, MapPin } from "lucide-react";

import SectionHeader from "../components/SectionHeader.jsx";

const EMAIL = "sahatushankar234@gmail.com";

const stats = [
  { value: "1+ yr", label: "Professional experience" },
  { value: "3", label: "Live products" },
  { value: "9.15", label: "B.Tech CGPA" },
  { value: "MVP", label: "Of the month, Jan 2026" },
];

const facts = [
  { icon: MapPin, label: "Based in", value: "New Town, Kolkata, India" },
  { icon: Briefcase, label: "Working at", value: "Kyptronix LLP" },
  { icon: GraduationCap, label: "Education", value: "B.Tech CSE, UEM Kolkata" },
  { icon: Languages, label: "Languages", value: "English, Hindi, Bengali" },
];

// One card shape for the whole grid: artwork on top, text below, same padding everywhere.
const Card = ({ className = "", children }) => (
  <div className={`card flex h-full flex-col overflow-hidden p-6 sm:p-7 ${className}`}>{children}</div>
);

const CardText = ({ title, children }) => (
  <div className="mt-auto pt-6">
    <h3 className="text-lg font-semibold text-white">{title}</h3>
    <div className="mt-2 text-[15px] leading-relaxed text-zinc-400">{children}</div>
  </div>
);

const Art = ({ src, alt, className = "" }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <img src={src} alt={alt} loading="lazy" className="max-h-full w-auto max-w-full object-contain" />
  </div>
);

const About = () => {
  const globeRef = useRef();
  const globeBoxRef = useRef(null);
  const [globeSize, setGlobeSize] = useState(320);
  const [copied, setCopied] = useState(false);

  // Keep the globe inside its card on every screen width.
  useEffect(() => {
    const el = globeBoxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setGlobeSize(Math.max(220, Math.min(340, Math.floor(entry.contentRect.width))));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section id="about" className="section">
      <div className="page">
        <SectionHeader eyebrow="About" title="A bit about me">
          I turn messy, real-world problems into software people actually use — and I care about the details that make
          a product feel trustworthy.
        </SectionHeader>

        <div className="mt-12 grid auto-rows-auto gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Intro */}
          <Card>
            <Art src="/assets/grid1.png" alt="Illustration of Tushankar" className="h-52" />
            <CardText title="Hi, I’m Tushankar Saha">
              A Full Stack &amp; Mobile Developer with 1+ year at Kyptronix LLP, shipping production web platforms and
              cross-platform mobile apps — from database to deploy.
            </CardText>
          </Card>

          {/* Stack */}
          <Card>
            <Art src="/assets/grid2.png" alt="Tech stack icons" className="h-52" />
            <CardText title="Tech stack">
              React, Next.js and React Native on the front; Node.js, Express and MongoDB on the back — plus Java and
              Spring Boot, and PostgreSQL when the data calls for it.
            </CardText>
          </Card>

          {/* Location — spans two rows on large screens */}
          <Card className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div className="flex flex-1 items-center justify-center">
              <div ref={globeBoxRef} className="flex aspect-square w-full max-w-[22rem] items-center justify-center">
                <Globe
                  ref={globeRef}
                  onGlobeReady={() =>
                    globeRef.current?.pointOfView({ lat: 22.58, lng: 88.46, altitude: 2.2 }, 1500)
                  }
                  height={globeSize}
                  width={globeSize}
                  backgroundColor="rgba(0, 0, 0, 0)"
                  backgroundImageOpacity={0.5}
                  showAtmosphere
                  showGraticules
                  globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                  bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                  labelsData={[{ lat: 22.58, lng: 88.46, text: "Kolkata, India", color: "white", size: 15 }]}
                />
              </div>
            </div>
            <CardText title="Flexible with time zones & locations">
              Based in New Town, Kolkata (IST, UTC+5:30) and open to remote and on-site roles.
            </CardText>
            <a href="#contact" className="btn-secondary mt-6 w-full">
              Contact me <ArrowRight size={16} />
            </a>
          </Card>

          {/* Passion — wide card, artwork beside the text on large screens */}
          <Card className="md:col-span-2 lg:flex-row lg:items-center lg:gap-8">
            <Art src="/assets/grid3.png" alt="" className="h-44 lg:h-full lg:w-1/2 lg:min-h-[12rem]" />
            <div className="pt-6 lg:w-1/2 lg:pt-0">
              <h3 className="text-lg font-semibold text-white">My passion for coding</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">
                Whether it&apos;s matching candidates to jobs across Europe, showing someone where every rupee of their
                salary goes, or keeping a shopkeeper billing when the internet drops — I design the data model, write
                the API, build the interface, wire up payments and put it on a server I can monitor.
              </p>
            </div>
          </Card>

          {/* Quick facts */}
          <Card className="justify-between gap-8 md:col-span-1 lg:col-span-2">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.06] sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-black-100 px-4 py-5">
                  <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{s.value}</p>
                  <p className="mt-1 text-xs leading-snug text-zinc-500">{s.label}</p>
                </div>
              ))}
            </div>

            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03]">
                    <Icon size={16} className="text-zinc-400" />
                  </span>
                  <div>
                    <dt className="eyebrow">{label}</dt>
                    <dd className="mt-1 text-[15px] text-zinc-200">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Card>

          {/* Email */}
          <Card className="md:col-span-1">
            <Art src="/assets/grid4.png" alt="" className="h-28" />
            <div className="mt-auto pt-6 text-center">
              <p className="eyebrow">Contact me</p>
              <button
                type="button"
                onClick={handleCopy}
                className="mt-3 inline-flex max-w-full items-center justify-center gap-2 text-base font-medium text-white transition-colors hover:text-zinc-300 sm:text-lg"
                aria-label="Copy email address"
              >
                {copied ? <Check size={18} className="shrink-0 text-emerald-400" /> : <Copy size={18} className="shrink-0 text-zinc-500" />}
                <span className="truncate">{EMAIL}</span>
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
