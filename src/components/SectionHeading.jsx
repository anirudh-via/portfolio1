export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.3em] text-brand-700/75">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-black md:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-black/70">{description}</p>
    </div>
  );
}
