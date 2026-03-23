import { motion } from 'framer-motion';

export function ExperienceCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-sand-50">{item.role}</h3>
          <p className="text-base text-brand-100">{item.company}</p>
        </div>
        <p className="text-sm uppercase tracking-[0.2em] text-sand-300/60">{item.period}</p>
      </div>
      <p className="mt-3 text-base leading-relaxed text-sand-200/80">{item.description}</p>
    </motion.div>
  );
}
