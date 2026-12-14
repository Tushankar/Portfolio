import { socialLinks } from "../constants/index.js";

const Footer = () => (
  <footer className="border-t border-white/[0.06]">
    <div className="page flex flex-col gap-4 pb-28 pt-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Tushankar Saha · tushankar.online</p>
      <div className="flex gap-6">
        {socialLinks.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="link-quiet"
          >
            {s.name}
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
