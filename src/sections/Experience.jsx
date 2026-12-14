import { Award } from "lucide-react";

import SectionHeader from "../components/SectionHeader.jsx";
import { experience } from "../constants/index.js";

const Experience = () => (
  <section id="experience" className="section">
    <div className="page grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <SectionHeader eyebrow="Experience" title="Where I've worked">
            1+ year shipping production web and mobile products for international clients.
          </SectionHeader>
        </div>
      </div>

      <ol className="relative lg:col-span-8">
        {experience.map((item, i) => (
          <li
            key={`${item.role}-${item.period}`}
            className={`relative grid gap-2 border-white/[0.06] pb-10 sm:grid-cols-[10rem_1fr] sm:gap-8 ${
              i > 0 ? "border-t pt-10" : ""
            }`}
          >
            <p className="text-sm text-zinc-500 sm:pt-0.5">{item.period}</p>

            <div>
              <h3 className="text-lg font-semibold text-white">{item.role}</h3>
              <p className="mt-1 text-sm text-zinc-400">
                {item.companyUrl ? (
                  <a href={item.companyUrl} target="_blank" rel="noopener noreferrer" className="link-quiet text-zinc-300">
                    {item.company}
                  </a>
                ) : (
                  <span className="text-zinc-300">{item.company}</span>
                )}
                <span className="mx-2 text-zinc-600">·</span>
                {item.location}
              </p>

              <ul className="mt-4 space-y-2.5">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-zinc-400">
                    <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                    {point}
                  </li>
                ))}
              </ul>

              {item.note && (
                <p className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-300">
                  <Award size={16} className="text-amber-300/80" />
                  {item.note}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
