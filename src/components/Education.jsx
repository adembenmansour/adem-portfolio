import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { educationList } from '../data/timeline';

const YEAR_BADGES = {
  'masters-network': '2025+',
  'bachelor-cs': '22–25',
  baccalaureate: '2022',
};

export default function Education() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#070B14] py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-[#477BFF]/[0.06] blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00B8FF]">
              <span className="rounded border border-[#00B8FF]/30 bg-[#00B8FF]/10 px-2 py-0.5 text-[10px]">
                05
              </span>
              <span>Academic Journey</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F7FC] sm:text-4xl">
              Foundations &amp; Specialization.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9AA9BC] sm:text-[15px]">
            Structured progression from computer science foundations to software systems (GLSI) and
            graduate Network Engineering at ISIMA.
          </p>
        </div>

        {/* Horizontal Stepped Academic Progression on Desktop, Connected Vertical Journey on Mobile */}
        <div className="relative mt-9">
          {/* Desktop horizontal connecting track aligned with fixed-height year header */}
          <div
            aria-hidden="true"
            className="absolute top-[88px] right-0 left-0 hidden h-px bg-gradient-to-r from-[#00B8FF] via-[#477BFF]/55 to-white/10 lg:block"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
            {educationList.map((item, idx) => {
              const isCurrent = item.status === 'Current';
              const bigYear = YEAR_BADGES[item.id] || item.period;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex flex-col border-l border-white/[0.1] pl-6 lg:border-l-0 lg:pl-0"
                >
                  {/* Mobile vertical node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-2 -left-[6.5px] h-3 w-3 rounded-full border lg:hidden ${
                      isCurrent
                        ? 'border-[#00B8FF] bg-[#00B8FF] shadow-[0_0_12px_#00B8FF]'
                        : 'border-[#477BFF] bg-[#070B14]'
                    }`}
                  />

                  {/* Oversized Year Typography + Desktop Rail Node */}
                  <div className="relative flex items-end justify-between pb-5 lg:h-[88px] lg:pb-6">
                    <span
                      className={`font-display text-5xl font-extrabold leading-none tracking-[-0.04em] select-none sm:text-6xl ${
                        isCurrent
                          ? 'bg-gradient-to-r from-[#00B8FF] to-[#477BFF] bg-clip-text text-transparent'
                          : 'text-white/[0.14] transition-colors group-hover:text-white/[0.26]'
                      }`}
                    >
                      {bigYear}
                    </span>

                    <span className="font-mono text-xs text-[#9AA9BC]">{item.period}</span>

                    {/* Desktop milestone dot right on the horizontal track */}
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-[-6px] left-0 hidden h-3 w-3 rounded-full border lg:block ${
                        isCurrent
                          ? 'border-[#00B8FF] bg-[#00B8FF] shadow-[0_0_16px_rgba(0,184,255,0.8)]'
                          : 'border-[#477BFF] bg-[#070B14]'
                      }`}
                    />
                  </div>

                  {/* Milestone Content */}
                  <div className="pt-2 lg:pt-6">
                    {isCurrent && (
                      <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#00B8FF]/35 bg-[#00B8FF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#00B8FF]">
                        <GraduationCap className="h-3 w-3" />
                        Current Program
                      </span>
                    )}

                    <h3 className="font-display text-xl font-bold leading-snug text-[#F4F7FC] sm:text-[22px]">
                      {item.degree}
                    </h3>

                    <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#00B8FF]/90">
                      {item.specialization}
                    </p>

                    <div className="mt-5 border-t border-white/[0.08] pt-4">
                      <p className="font-mono text-xs text-[#9AA9BC]">{item.institution}</p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
