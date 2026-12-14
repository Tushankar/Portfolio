import SectionHeader from "../components/SectionHeader.jsx";
import { skillGroups } from "../constants/index.js";

const Skills = () => (
  <section id="skills" className="section">
    <div className="page">
      <SectionHeader eyebrow="Skills" title="Tools I use every day">
        The stack behind the projects above, grouped by where I use it.
      </SectionHeader>

      <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div key={group.title} className="bg-black-100 p-6 sm:p-7">
            <h3 className="text-sm font-medium text-white">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
