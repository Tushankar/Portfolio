import SectionHeader from "../components/SectionHeader.jsx";
import { clientReviews } from "../constants/index.js";

const Clients = () => (
  <section id="testimonials" className="section">
    <div className="page">
      <SectionHeader eyebrow="Testimonials" title="What clients say" />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {clientReviews.map((item) => (
          <figure key={`review-${item.id}`} className="card flex flex-col justify-between p-6 sm:p-8">
            <blockquote className="text-[15px] leading-relaxed text-zinc-300 sm:text-base">
              “{item.review}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <img
                src={`/${item.img}`}
                alt=""
                loading="lazy"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-white/10"
              />
              <span className="text-sm font-medium text-white">{item.name.trim()}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Clients;
