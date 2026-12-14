const SectionHeader = ({ eyebrow, title, children, aside }) => (
  <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
    <div>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {children && <p className="lead">{children}</p>}
    </div>
    {aside && <div className="shrink-0">{aside}</div>}
  </div>
);

export default SectionHeader;
