import SectionHeader from "../components/SectionHeader.jsx";

const facts = [
  { label: "Based in", value: "New Town, Kolkata, India" },
  { label: "Working at", value: "Kyptronix LLP" },
  { label: "Education", value: "B.Tech CSE, UEM Kolkata · CGPA 9.15" },
  { label: "Languages", value: "English, Hindi, Bengali" },
  { label: "Open to", value: "Remote & on-site roles" },
];

const About = () => (
  <section id="about" className="section">
    <div className="page grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <SectionHeader eyebrow="About" title="A bit about me" />
      </div>

      <div className="lg:col-span-8">
        <div className="space-y-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
          <p>
            I like turning messy, real-world problems into software people actually use — whether that&apos;s matching
            candidates to jobs across Europe, showing someone where every rupee of their salary goes, or keeping a
            shopkeeper billing when the internet drops.
          </p>
          <p>
            Most of my work spans the whole stack: I design the data model, write the API, build the web and mobile
            interface, wire up payments and put it on a server I can monitor. I care about the details that make a
            product feel trustworthy — clear states, fast screens and numbers that add up.
          </p>
        </div>

        <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-white/[0.06] pt-8 sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="eyebrow">{f.label}</dt>
              <dd className="mt-1.5 text-[15px] text-zinc-200">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
);

export default About;
