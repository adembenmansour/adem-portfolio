import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { experiences } from '../data/timeline';

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#090F1C] py-14 sm:py-16 lg:py-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-engineering-dots absolute inset-0 opacity-45" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00B8FF]">
              <span className="rounded border border-[#00B8FF]/30 bg-[#00B8FF]/10 px-2 py-0.5 text-[10px]">
                04
              </span>
              <span>Experience Timeline</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F7FC] sm:text-4xl">
              Engineering in Production.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9AA9BC] sm:text-[15px]">
            Applied software and backend engineering internships delivering microservices, API
            gateways, message queues, and full-stack booking architectures.
          </p>
        </div>

        {/* Glowing Vertical Timeline */}
        <div className="relative mt-9 pl-7 sm:pl-10 lg:pl-0">
          {/* Spine line (left on mobile/tablet, centered at 4/12 boundary on desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2.5 w-px bg-white/[0.08] lg:left-[33.3333%]"
          />
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[#00B8FF] via-[#477BFF] to-[#00B8FF]/20 shadow-[0_0_12px_rgba(0,184,255,0.6)] lg:left-[33.3333%]"
          />

          <div className="space-y-10 lg:space-y-12">
            {experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
              >
                {/* Glowing Node Marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[22px] flex h-4 w-4 items-center justify-center rounded-full border border-[#00B8FF] bg-[#070B14] shadow-[0_0_18px_rgba(0,184,255,0.65)] sm:-left-[34px] lg:left-[calc(33.3333%-8px)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#00B8FF]" />
                </span>

                {/* Left 4 Cols — Emphasized Company & Dates */}
                <div className="lg:col-span-4 lg:pr-8 lg:text-right">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#00B8FF]">
                    {exp.period}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#F4F7FC] sm:text-3xl">
                    {exp.company}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-[#9AA9BC] lg:justify-end">
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="h-3.5 w-3.5 text-[#477BFF]" />
                      {exp.type}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Right 8 Cols — Strong Role Typography & Responsibility Ledger */}
                <div className="lg:col-span-8 lg:pl-8">
                  <h4 className="font-display text-xl font-bold text-[#F4F7FC] sm:text-2xl">
                    {exp.role}
                  </h4>

                  <div className="mt-4 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                    {exp.highlights.map((item, hIdx) => (
                      <div
                        key={item}
                        className="flex items-start gap-3.5 py-2.5 transition-colors hover:bg-white/[0.02]"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-semibold text-[#00B8FF]/80">
                          0{hIdx + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-[#9AA9BC] sm:text-[15.5px]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#00B8FF]/20 bg-[#0D1423] px-3 py-1 font-mono text-[11px] text-[#F4F7FC]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
