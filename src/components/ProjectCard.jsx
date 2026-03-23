import { motion } from 'framer-motion';

export function ProjectCard({ project, index }) {
  return (
    <motion.article
      id={index === 0 ? 'projects' : undefined}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="rounded-[1.75rem] border border-black/5 bg-white/75 p-5 shadow-lg shadow-black/5 backdrop-blur transition-all hover:-translate-y-1 hover:bg-white"
    >
      <p className="text-sm uppercase tracking-[0.3em] text-brand-700/70">Featured project</p>
      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-black">{project.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-black/70">{project.summary}</p>
      <div className="mt-5 rounded-2xl bg-[#efe7da] p-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-black/45">Outcome</p>
        <p className="mt-2 text-base text-black">{project.impact}</p>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span key={item} className="rounded-full bg-brand-400/15 px-3 py-2 text-sm font-medium text-brand-700">
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
