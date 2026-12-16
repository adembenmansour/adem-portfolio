import { motion } from 'framer-motion';
import {
  Cloud,
  Compass,
  GraduationCap,
  MapPin,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

const FOCUS_DISCIPLINES = [
  {
    code: '01',
    title: 'Network Engineering',
    detail: 'TCP/IP, VLAN segmentation, L2/L3 routing & switching, VPN tunneling, and QoS traffic engineering.',
    icon: Network,
  },
  {
    code: '02',
    title: 'Cloud Computing',
    detail: 'Containerized workloads, multi-service orchestration, reverse proxy routing, and resilient cloud architectures.',
    icon: Cloud,
  },
  {
    code: '03',
    title: 'DevOps & Automation',
    detail: 'CI/CD pipelines with Jenkins & GitHub Actions paired with Terraform and Ansible Infrastructure as Code.',
    icon: Workflow,
  },
  {
    code: '04',
    title: 'Infrastructure & Security',
    detail: 'Linux hardening, firewall policy enforcement, packet inspection, and observability with Prometheus & Grafana.',
    icon: ShieldCheck,
  },
];

const SPEC_LEDGER = [
  { label: 'Status', value: "Master's Student", icon: GraduationCap },
  { label: 'Institution', value: 'ISIMA — University of Monastir', icon: Compass },
  { label: 'Location', value: 'Tunisia', icon: MapPin },
  { label: 'Objective', value: 'Interested in PFE opportunities', icon: ShieldCheck },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#070B14] py-14 sm:py-16 lg:py-20"
    >
      {/* Subtle architectural diagonal & coordinate markers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 h-[520px] w-[520px] rounded-full bg-[#00B8FF]/[0.05] blur-[150px]" />
        <div className="absolute bottom-0 left-12 h-[380px] w-[380px] rounded-full bg-[#477BFF]/[0.05] blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Editorial Issue Kicker + Oversized Magazine Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-white/[0.08] pb-6 lg:pb-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00B8FF]">
              <span className="rounded border border-[#00B8FF]/30 bg-[#00B8FF]/10 px-2 py-0.5 text-[10px]">
                01
              </span>
              <span>Editorial Profile</span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9AA9BC]/65">
              Monastir, Tunisia // Network &amp; Cloud Systems
            </span>
          </div>

          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F4F7FC] sm:text-5xl lg:text-[4rem]">
            Beyond{' '}
            <span className="bg-gradient-to-r from-[#00B8FF] via-[#4EA6FF] to-[#477BFF] bg-clip-text text-transparent">
              The Code.
            </span>
          </h2>
        </motion.div>

        {/* Asymmetric 12-Column Editorial Spread */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* LEFT 7 COLS — Editorial Statement + Horizontal Discipline Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-display text-2xl font-semibold leading-[1.38] tracking-[-0.02em] text-[#F4F7FC] sm:text-[1.75rem]">
              I&apos;m <span className="text-[#00B8FF]">Adem Ben Mansour</span>, a Master&apos;s
              student in Network Engineering at ISIMA, University of Monastir, Tunisia.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#9AA9BC] sm:text-[17px]">
              My interests include computer networks, cloud computing, DevOps practices,
              cybersecurity, and infrastructure automation. I enjoy building practical solutions
              that combine software engineering with reliable infrastructure.
            </p>

            {/* Editorial Hairline Focus List (replaces repetitive cards) */}
            <div className="mt-7 border-t border-white/[0.1] divide-y divide-white/[0.08]">
              {FOCUS_DISCIPLINES.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.code}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="group relative flex flex-col gap-2 py-3.5 transition-colors sm:flex-row sm:items-start sm:gap-5"
                  >
                    {/* Hover left accent indicator */}
                    <span
                      aria-hidden="true"
                      className="absolute top-5 bottom-5 left-0 w-0.5 scale-y-0 bg-[#00B8FF] transition-transform duration-300 group-hover:scale-y-100"
                    />

                    <div className="flex items-center gap-3 pl-0 transition-all duration-300 group-hover:pl-3 sm:w-56 sm:shrink-0">
                      <span className="font-mono text-xs font-semibold text-[#00B8FF]/75">
                        {item.code}
                      </span>
                      <Icon className="h-4 w-4 shrink-0 text-[#477BFF] transition-colors group-hover:text-[#00B8FF]" />
                      <h3 className="font-display text-[15px] font-bold text-[#F4F7FC]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#9AA9BC] transition-colors group-hover:text-[#F4F7FC]/90">
                      {item.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT 5 COLS — Animated Network & Cloud Illustration + Spec Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            {/* Technical Network & Cloud Blueprint Illustration */}
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B111E] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              <div className="bg-engineering-grid absolute inset-0 opacity-65" />

              <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-3">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#00B8FF]">
                  Architecture // Edge-to-Cloud
                </span>
                <span className="font-mono text-[10px] text-[#9AA9BC]">Schematic</span>
              </div>

              <svg
                viewBox="0 0 380 250"
                className="relative z-10 my-3 w-full"
                fill="none"
                role="img"
                aria-label="Technical schematic illustrating network perimeter, encrypted tunnel, container orchestration, and observability"
              >
                <defs>
                  <linearGradient id="aboutPipe" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00B8FF" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#477BFF" stopOpacity="0.9" />
                  </linearGradient>
                </defs>

                {/* Tier 1: Network Perimeter */}
                <rect x="18" y="24" width="102" height="60" rx="10" fill="#111C30" stroke="#00B8FF" strokeOpacity="0.45" />
                <text x="32" y="47" fill="#00B8FF" fontSize="9" fontFamily="JetBrains Mono, monospace">L2/L3 EDGE</text>
                <text x="32" y="64" fill="#F4F7FC" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Firewall • VPN</text>

                {/* Tier 2: Orchestration Core */}
                <rect x="142" y="92" width="108" height="64" rx="10" fill="#111C30" stroke="#477BFF" strokeOpacity="0.55" />
                <text x="156" y="116" fill="#477BFF" fontSize="9" fontFamily="JetBrains Mono, monospace">ORCHESTRATION</text>
                <text x="156" y="133" fill="#F4F7FC" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">K8s • Docker</text>

                {/* Tier 3: Automation & Telemetry */}
                <rect x="260" y="24" width="102" height="60" rx="10" fill="#111C30" stroke="#00B8FF" strokeOpacity="0.4" />
                <text x="272" y="47" fill="#00B8FF" fontSize="9" fontFamily="JetBrains Mono, monospace">AUTOMATION</text>
                <text x="272" y="64" fill="#F4F7FC" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">TF • Ansible</text>

                <rect x="256" y="168" width="106" height="58" rx="10" fill="#0D1423" stroke="#ffffff" strokeOpacity="0.16" />
                <text x="270" y="191" fill="#9AA9BC" fontSize="9" fontFamily="JetBrains Mono, monospace">OBSERVABILITY</text>
                <text x="270" y="208" fill="#F4F7FC" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Prom • Grafana</text>

                <rect x="18" y="168" width="104" height="58" rx="10" fill="#0D1423" stroke="#ffffff" strokeOpacity="0.16" />
                <text x="32" y="191" fill="#9AA9BC" fontSize="9" fontFamily="JetBrains Mono, monospace">SYSTEMS</text>
                <text x="32" y="208" fill="#F4F7FC" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">Linux • Nginx</text>

                {/* Connecting Bus Paths */}
                <path d="M120 54 H196 V92" stroke="url(#aboutPipe)" strokeWidth="1.5" strokeOpacity="0.5" />
                <path d="M260 54 H196" stroke="url(#aboutPipe)" strokeWidth="1.5" strokeOpacity="0.5" />
                <path d="M122 197 H196 V156" stroke="url(#aboutPipe)" strokeWidth="1.5" strokeOpacity="0.45" />
                <path d="M256 197 H196" stroke="url(#aboutPipe)" strokeWidth="1.5" strokeOpacity="0.45" />

                {/* Animated Packet Signals */}
                <motion.circle
                  r="3.2"
                  fill="#00B8FF"
                  animate={{ cx: [120, 196, 196], cy: [54, 54, 92] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.circle
                  r="3.2"
                  fill="#477BFF"
                  animate={{ cx: [260, 196, 196], cy: [54, 54, 156] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                />
              </svg>

              {/* Editorial Profile Spec Ledger */}
              <div className="relative z-10 mt-2 border-t border-white/[0.08] pt-4">
                <dl className="divide-y divide-white/[0.06]">
                  {SPEC_LEDGER.map(({ label, value, icon: Icon }) => (
                    <div key={label} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9AA9BC]/80">
                        <Icon className="h-3.5 w-3.5 text-[#00B8FF]" />
                        <span>{label}</span>
                      </dt>
                      <dd className="text-right text-xs font-semibold text-[#F4F7FC] sm:text-[13px]">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
