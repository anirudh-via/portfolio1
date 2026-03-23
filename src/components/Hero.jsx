import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 lg:px-8 lg:pt-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="overflow-hidden rounded-[2rem] border border-black/5 bg-white/75 p-6 shadow-xl shadow-black/5 backdrop-blur md:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-400/15 px-4 py-2 text-base font-medium text-brand-700">
              <Sparkles className="h-5 w-5" />
              Portfolio concept recommendation
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-black sm:text-5xl md:text-6xl">
              Build a portfolio that feels premium, focused, and unmistakably yours.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-black/70 sm:text-lg">
              I recommend a modern tech template with editorial spacing: an off-white background, crisp black typography, one cool accent, concise case studies, and subtle motion that supports the story instead of distracting from it.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#projects" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-400 px-6 py-3 text-base font-semibold text-ink-950 transition-all hover:brightness-110 active:scale-[0.98]">
                Explore the template
                <ArrowRight className="h-5 w-5" />
              </a>
              <a href="#contact" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-black/10 bg-white/70 px-6 py-3 text-base font-semibold text-black transition-all hover:bg-white active:scale-[0.98]">
                Download resume layout
                <Download className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-[#efe7da] p-5 shadow-inner shadow-black/5">
            <div className="rounded-[1.5rem] border border-black/5 bg-gradient-to-br from-brand-500/10 to-white/60 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-black/45">Suggested visual system</p>
              <div className="mt-5 space-y-4">
                {[
                  ['Palette', 'Soft ivory, black ink, electric sky'],
                  ['Typography', 'Bold display headlines with clean body copy'],
                  ['Components', 'Rounded elevated cards, soft shadows, crisp spacing'],
                  ['Mood', 'Senior, calm, technical, design-aware'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white/70 p-4">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700/80">{label}</p>
                    <p className="mt-2 text-base leading-relaxed text-black/80">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
