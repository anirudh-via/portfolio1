export function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.3em] text-brand-100/75">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-sand-50 md:text-4xl">{title}</h2>
      <p className="mt-3 text-base leading-relaxed text-sand-200/80">{description}</p>
    </div>
  );
}
