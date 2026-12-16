import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Layers,
  Lock,
  Sparkles,
  X,
} from 'lucide-react';
import { projects } from '../data/projects';
import { GitHubIcon } from './SocialIcons';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.07] bg-[#070B14] py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-12 left-1/3 h-[380px] w-[420px] rounded-full bg-[#00B8FF]/[0.05] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Compact Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[#00B8FF]">
              <span className="rounded border border-[#00B8FF]/30 bg-[#00B8FF]/10 px-2 py-0.5 text-[10px]">
                03
              </span>
              <span>Selected Projects</span>
            </div>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F7FC] sm:text-4xl">
              Engineered Systems{' '}
              <span className="bg-gradient-to-r from-[#00B8FF] to-[#477BFF] bg-clip-text text-transparent">
                in Practice.
              </span>
            </h2>
          </div>

          <a
            href="https://github.com/adembenmansour"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/12 bg-[#0D1423] px-3.5 py-2 text-xs font-medium text-[#F4F7FC] transition-all hover:-translate-y-0.5 hover:border-[#00B8FF]/50 hover:text-[#00B8FF]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#00B8FF]" />
            <span>github.com/adembenmansour</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Compact 2-Column Desktop / 1-Column Mobile Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, idx) => {
            const isFeatured = idx === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-[#050B18] transition-all duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? 'border-[#00B8FF]/45 shadow-[0_16px_44px_rgba(0,184,255,0.14)] hover:border-[#00B8FF]/75 hover:shadow-[0_20px_54px_rgba(0,184,255,0.22)]'
                    : 'border-white/[0.09] hover:border-[#00B8FF]/45 hover:shadow-[0_16px_42px_rgba(0,184,255,0.12)]'
                }`}
              >
                {/* Project Visual Preview — seamless #050B18 edge blending */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#050B18]">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    width={1344}
                    height={756}
                    loading={isFeatured ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out [mask-image:radial-gradient(ellipse_96%_92%_at_50%_48%,#000_72%,transparent_100%)] group-hover:scale-[1.03]"
                  />

                  {/* Multi-edge dark navy (#050B18) feathering without darkening the subject */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#050B18] via-[#050B18]/60 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#050B18]/85 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#050B18]/85 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#050B18]/70 to-transparent"
                  />

                  {/* Subtle electric-blue hover rim glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_15%,rgba(0,184,255,0.16),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Corner Number / Featured Pill */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className="rounded-md border border-white/15 bg-[#050B18]/85 px-2 py-0.5 font-mono text-[10px] font-bold backdrop-blur-md"
                      style={{ color: project.accent }}
                    >
                      {project.number}
                    </span>
                    {isFeatured && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-[#00B8FF]/40 bg-[#050B18]/85 px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#00B8FF] backdrop-blur-md">
                        <Sparkles className="h-2.5 w-2.5" />
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Compact Card Body */}
                <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#050B18] to-[#0A1324] p-4 pt-2 sm:p-5 sm:pt-2">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#F4F7FC] sm:text-xl">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#9AA9BC]/80">
                        {project.domain}
                      </span>
                    </div>

                    <p
                      className="mt-0.5 text-xs font-medium"
                      style={{ color: project.accent }}
                    >
                      {project.subtitle}
                    </p>

                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#9AA9BC]">
                      {project.description}
                    </p>

                    {/* Compact Technology Tags */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-[#070B14]/80 px-2 py-0.5 font-mono text-[10px] text-[#F4F7FC]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#070B14] px-3 py-1.5 text-xs font-semibold text-[#F4F7FC] transition-colors hover:border-[#00B8FF]/50 hover:text-[#00B8FF]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Repository URL not yet linked — configure verified githubUrl in src/data/projects.js"
                        className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-lg border border-white/[0.07] bg-[#070B14]/65 px-3 py-1.5 text-[11px] font-medium text-[#9AA9BC]/65"
                      >
                        <Lock className="h-3 w-3 text-[#9AA9BC]/60" />
                        <span>Repo Pending URL</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold text-[#070B14] transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8FF]"
                      style={{
                        background: `linear-gradient(135deg, ${project.accent}, #477BFF)`,
                      }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* View Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#04070E]/82 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0D1423] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#070B14]/90 text-[#F4F7FC] transition-colors hover:border-[#00B8FF]/50 hover:text-[#00B8FF]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-video w-full overflow-hidden bg-[#050B18]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  width={1344}
                  height={756}
                  className="h-full w-full object-cover object-center [mask-image:radial-gradient(ellipse_97%_94%_at_50%_48%,#000_74%,transparent_100%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0D1423] via-[#0D1423]/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#050B18]/80 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#050B18]/80 to-transparent"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className="rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                    style={{
                      borderColor: `${selectedProject.accent}55`,
                      backgroundColor: `${selectedProject.accent}18`,
                      color: selectedProject.accent,
                    }}
                  >
                    PROJECT {selectedProject.number}
                  </span>
                  <span className="font-mono text-xs text-[#9AA9BC]">
                    {selectedProject.domain}
                  </span>
                </div>

                <h3
                  id="project-modal-title"
                  className="mt-3 font-display text-2xl font-bold text-[#F4F7FC] sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium" style={{ color: selectedProject.accent }}>
                  {selectedProject.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
                  {selectedProject.description}
                </p>

                <div className="mt-6">
                  <h4 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F7FC]">
                    <Layers className="h-4 w-4 text-[#00B8FF]" />
                    Engineering Breakdown
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9AA9BC]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00B8FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F7FC]">
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#111C30] px-3 py-1 font-mono text-xs text-[#F4F7FC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-xs text-[#9AA9BC]/80">
                    Repository URL configurable in{' '}
                    <code className="text-[#F4F7FC]">src/data/projects.js</code>
                  </span>
                  <a
                    href="https://github.com/adembenmansour"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#00B8FF]/35 bg-[#111C30] px-4 py-2 text-xs font-semibold text-[#F4F7FC] transition-colors hover:border-[#00B8FF] hover:text-[#00B8FF]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    View GitHub Profile
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
