import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { Hero } from './components/Hero';
import { SectionHeading } from './components/SectionHeading';
import { ProjectCard } from './components/ProjectCard';
import { ExperienceCard } from './components/ExperienceCard';
import { SkillPill } from './components/SkillPill';

const projects = [
  {
    title: 'Signal OS',
    summary: 'A workflow intelligence platform that helped product teams cut weekly reporting time by 68%.',
    impact: 'Scaled to 42 enterprise teams',
    stack: ['React', 'TypeScript', 'Node', 'Postgres'],
  },
  {
    title: 'Northstar Commerce',
    summary: 'Rebuilt the storefront experience with performance-first architecture and conversion-focused UX.',
    impact: '+21% checkout completion',
    stack: ['Next.js', 'GraphQL', 'Shopify'],
  },
  {
    title: 'Atlas Labs',
    summary: 'Designed a data storytelling dashboard for climate researchers with live scenario modeling.',
    impact: 'Used in 3 national grant proposals',
    stack: ['D3', 'Python', 'FastAPI'],
  },
];

const experience = [
  {
    role: 'Senior Product Engineer',
    company: 'Helio Systems',
    period: '2023 — Present',
    description: 'Leading frontend architecture, mentoring engineers, and shipping customer-facing AI workflows.',
  },
  {
    role: 'Frontend Engineer',
    company: 'Motive Studio',
    period: '2020 — 2023',
    description: 'Built polished web experiences for SaaS and commerce brands with a focus on speed and clarity.',
  },
  {
    role: 'Product Designer → Developer',
    company: 'Independent',
    period: '2017 — 2020',
    description: 'Bridged design and engineering for startups that needed fast iteration and strong visual systems.',
  },
];

const skills = ['Product strategy', 'Design systems', 'React', 'Node.js', 'Data visualization', 'Performance', 'Accessibility', 'Prototyping'];

export default function App() {
  return (
    <main className="min-h-screen">
      <Hero />

      <section className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid gap-4 md:grid-cols-3"
        >
          {[
            ['8+', 'years building digital products'],
            ['14', 'launches across SaaS, commerce, and climate'],
            ['3', 'disciplines blended: product, design, engineering'],
          ].map(([value, label]) => (
            <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/20 backdrop-blur">
              <p className="text-3xl font-extrabold tracking-tight text-sand-50">{value}</p>
              <p className="mt-2 text-base leading-relaxed text-sand-200/80">{label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title="Case studies that balance craft, clarity, and measurable outcomes."
          description="A portfolio should feel intentional. This concept uses a premium dark palette, editorial spacing, and concise storytelling to make each project feel high-value."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="About + experience"
              title="A modern tech portfolio with editorial restraint."
              description="This direction is ideal if you want to look polished, senior, and design-aware without feeling overdesigned. Keep the copy specific, the visuals calm, and the interactions subtle."
            />
            <div className="mt-6 space-y-4">
              {experience.map((item, index) => (
                <ExperienceCard key={item.company} item={item} index={index} />
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-brand-400/20 bg-brand-500/10 p-6 shadow-2xl shadow-brand-950/30 backdrop-blur">
            <div className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-400/15 px-4 py-2 text-base font-medium text-brand-100">
              <Sparkles className="h-5 w-5" />
              Recommended look & feel
            </div>
            <h3 className="mt-5 text-2xl font-bold tracking-tight text-sand-50">Dark, elegant, and quietly technical.</h3>
            <p className="mt-3 text-base leading-relaxed text-sand-200/80">
              Use a charcoal foundation, warm off-white text, and one electric accent color. Pair rounded glassmorphism cards with strong typography and restrained motion.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <SkillPill key={skill} label={skill} />
              ))}
            </div>
            <div className="mt-8 rounded-3xl bg-ink-900/80 p-5">
              <p className="text-sm uppercase tracking-[0.3em] text-sand-300/60">Template guidance</p>
              <ul className="mt-4 space-y-3 text-base leading-relaxed text-sand-100/85">
                <li>• Hero with a sharp one-line value proposition and two CTAs.</li>
                <li>• 3 featured projects max, each with impact and stack.</li>
                <li>• Short experience timeline instead of a dense resume dump.</li>
                <li>• Contact section with GitHub, LinkedIn, and email.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-brand-500/20 via-ink-900/90 to-ink-950 p-6 shadow-2xl shadow-black/30"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-brand-100/80">Next step</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-sand-50 md:text-4xl">If you like this direction, I can turn it into your full personal portfolio.</h2>
              <p className="mt-3 text-base leading-relaxed text-sand-200/80">
                Replace the sample content with your real projects, metrics, bio, and links. The structure is already optimized for mobile and easy scanning.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="mailto:alex@example.com" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-brand-400 px-6 py-3 text-base font-semibold text-ink-950 transition-all hover:brightness-110 active:scale-[0.98]">
                <Mail className="h-5 w-5" />
                Contact
              </a>
              <a href="#projects" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-base font-semibold text-sand-50 transition-all hover:bg-white/10 active:scale-[0.98]">
                View projects
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 text-sand-200/80">
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/5 px-4 py-2"><Github className="h-5 w-5" /> github.com/alexmercer</span>
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/5 px-4 py-2"><Linkedin className="h-5 w-5" /> linkedin.com/in/alexmercer</span>
            <span className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white/5 px-4 py-2"><Briefcase className="h-5 w-5" /> Available for senior product engineering roles</span>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
