import { motion } from 'framer-motion';

export function ProjectCard({ project, index }) {
  return (
    <motion.article
      id={index === 0 ? 'projects' : undefined}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20 backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/[0.07]"
    >
      <p className="text-sm uppercase tracking-[0.3em] text-brand-100/70">Featured project</p>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-sand-50">{project.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-sand-200/80">{project.summary}</p>
      <div className="mt-5 rounded-2xl bg-ink-900/80 p-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sand-300/60">Outcome</p>
        <p className="mt-2 text-base text-sand-50">{project.impact}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span key={item} className="rounded-full bg-brand-400/15 px-3 py-2 text-sm font-medium text-brand-100">
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
