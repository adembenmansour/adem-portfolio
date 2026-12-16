import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Cloud,
  Download,
  Lock,
  Mail,
  Network,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import ademPortrait from '../assets/adem-portrait.png';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const ROLES = [
  'Network Engineering',
  'Cloud Computing',
  'DevOps',
  'Infrastructure Automation',
];

const HERO_PILLARS = [
  { label: 'Network Engineering', icon: Network },
  { label: 'Linux & Security', icon: Lock },
  { label: 'Cloud & Containers', icon: Cloud },
  { label: 'CI/CD & IaC', icon: Workflow },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleExploreClick = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex flex-col justify-center overflow-hidden pt-22 pb-10 sm:pt-24 sm:pb-12 lg:min-h-[min(100vh,860px)] lg:pt-24 lg:pb-12"
    >
      {/* Ambient lighting & precision engineering grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-engineering-grid absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_80%_68%_at_50%_38%,#000_42%,transparent_100%)]" />
        <div className="absolute -top-36 left-[18%] h-[460px] w-[460px] rounded-full bg-[#00B8FF]/[0.095] blur-[140px]" />
        <div className="absolute top-1/3 right-[6%] h-[440px] w-[440px] rounded-full bg-[#477BFF]/[0.11] blur-[150px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#00B8FF]/25 bg-[#0D1423]/90 px-4 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00B8FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00B8FF]" />
            </span>
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#9AA9BC] sm:text-xs">
              NETWORK ENGINEERING • CLOUD • DEVOPS
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F4F7FC] sm:text-5xl lg:text-[3.85rem]"
          >
            Building{' '}
            <span className="bg-gradient-to-r from-[#00B8FF] via-[#45A8FF] to-[#477BFF] bg-clip-text text-transparent">
              Infrastructure.
            </span>
            <br />
            Engineering{' '}
            <span className="bg-gradient-to-r from-[#477BFF] via-[#2B9CFF] to-[#00B8FF] bg-clip-text text-transparent">
              Possibilities.
            </span>
          </motion.h1>

          {/* Identity & Dynamic Role Ticker */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3.5"
          >
            <span className="font-display text-lg font-bold tracking-wide text-[#F4F7FC] sm:text-xl">
              Adem Ben Mansour
            </span>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <div className="inline-flex h-8.5 min-w-[245px] items-center gap-2 rounded-lg border border-white/10 bg-[#0D1423]/95 px-3 font-mono text-xs shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-[#00B8FF]" />
              <div className="relative h-5 flex-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="absolute inset-0 flex items-center truncate font-medium text-[#F4F7FC]"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-[15.5px] leading-[1.7] text-[#9AA9BC] sm:text-[17px]"
          >
            Master&apos;s student in Network Engineering passionate about cloud technologies,
            secure networks, infrastructure automation, and building reliable digital solutions.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#projects"
              onClick={handleExploreClick}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#477BFF] px-6 py-3.5 text-sm font-semibold text-[#070B14] shadow-[0_10px_30px_rgba(0,184,255,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(0,184,255,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8FF]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="/Adem_Ben_Mansour_CV.pdf"
              download="Adem_Ben_Mansour_CV.pdf"
              className="group inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#0D1423]/90 px-6 py-3.5 text-sm font-semibold text-[#F4F7FC] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B8FF]/45 hover:bg-[#111C30] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8FF]"
            >
              <Download className="h-4 w-4 text-[#00B8FF] transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>Download My CV</span>
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-2.5 sm:gap-3"
          >
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#9AA9BC]/70">
              Links
            </span>
            <a
              href="https://github.com/adembenmansour"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0D1423]/75 px-3.5 py-2 text-xs font-medium text-[#9AA9BC] transition-all hover:-translate-y-0.5 hover:border-[#00B8FF]/40 hover:text-[#F4F7FC]"
            >
              <GitHubIcon className="h-3.5 w-3.5 text-[#00B8FF]" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/adem-ben-mansour-ba890a251/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0D1423]/75 px-3.5 py-2 text-xs font-medium text-[#9AA9BC] transition-all hover:-translate-y-0.5 hover:border-[#477BFF]/45 hover:text-[#F4F7FC]"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[#477BFF]" />
              LinkedIn
            </a>
            <a
              href="mailto:adembenmansour99@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0D1423]/75 px-3.5 py-2 text-xs font-medium text-[#9AA9BC] transition-all hover:-translate-y-0.5 hover:border-[#00B8FF]/40 hover:text-[#F4F7FC]"
            >
              <Mail className="h-3.5 w-3.5 text-[#00B8FF]" />
              Email
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN — Geometric Portrait Slot + Animated 3D Network Infrastructure */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[470px] lg:col-span-5 lg:max-w-none"
        >
          <div className="card-specular relative w-full overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-b from-[#0D1423]/95 via-[#0B1220]/95 to-[#070B14]/95 p-5 sm:p-6">
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,184,255,0.16),transparent_62%)]"
            />

            {/* Animated Isometric Network Mesh & Particle Paths */}
            <svg
              aria-hidden="true"
              viewBox="0 0 440 460"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
              fill="none"
            >
              <defs>
                <linearGradient id="heroMeshGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00B8FF" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#477BFF" stopOpacity="0.16" />
                </linearGradient>
              </defs>

              {/* Outer & Inner Geometric Topology Rings */}
              <polygon
                points="220,34 388,130 388,318 220,414 52,318 52,130"
                stroke="url(#heroMeshGrad)"
                strokeWidth="1"
                strokeDasharray="6 6"
              />
              <polygon
                points="220,76 348,149 348,299 220,372 92,299 92,149"
                stroke="#1B2E4E"
                strokeWidth="1"
              />

              {/* Cross-cluster links */}
              <line x1="52" y1="130" x2="220" y2="224" stroke="url(#heroMeshGrad)" strokeWidth="1" />
              <line x1="388" y1="130" x2="220" y2="224" stroke="url(#heroMeshGrad)" strokeWidth="1" />
              <line x1="52" y1="318" x2="220" y2="224" stroke="#1E345A" strokeWidth="1" />
              <line x1="388" y1="318" x2="220" y2="224" stroke="#1E345A" strokeWidth="1" />
              <line x1="220" y1="34" x2="220" y2="414" stroke="#172845" strokeWidth="1" />

              {/* Animated packet traces */}
              <motion.line
                x1="52"
                y1="130"
                x2="388"
                y2="318"
                stroke="#00B8FF"
                strokeOpacity="0.45"
                strokeWidth="1.25"
                strokeDasharray="10 240"
                animate={{ strokeDashoffset: [250, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              />
              <motion.line
                x1="388"
                y1="130"
                x2="52"
                y2="318"
                stroke="#477BFF"
                strokeOpacity="0.5"
                strokeWidth="1.25"
                strokeDasharray="10 240"
                animate={{ strokeDashoffset: [0, 250] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
              />

              {/* Infrastructure nodes */}
              {[
                { cx: 220, cy: 34, c: '#00B8FF' },
                { cx: 388, cy: 130, c: '#477BFF' },
                { cx: 388, cy: 318, c: '#00B8FF' },
                { cx: 220, cy: 414, c: '#477BFF' },
                { cx: 52, cy: 318, c: '#00B8FF' },
                { cx: 52, cy: 130, c: '#477BFF' },
              ].map((n, i) => (
                <g key={i}>
                  <circle cx={n.cx} cy={n.cy} r="7" fill={n.c} fillOpacity="0.16" />
                  <circle cx={n.cx} cy={n.cy} r="3" fill={n.c} />
                </g>
              ))}
            </svg>

            {/* Top Infrastructure Node Header */}
            <div className="relative z-10 flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#070B14]/85 px-3.5 py-2.5 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Server className="h-3.5 w-3.5 text-[#00B8FF]" />
                <span className="font-mono text-[11px] font-medium text-[#F4F7FC]">
                  adem@monastir-edge
                </span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[9.5px] uppercase tracking-wider text-emerald-300">
                  PFE Ready
                </span>
              </div>
            </div>

            {/* Central Circular Portrait Frame */}
            <div className="relative z-10 mx-auto my-6 flex aspect-square w-[68%] max-w-[252px] items-center justify-center">
              {/* Electric-blue ambient lighting behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#00B8FF]/25 via-[#477BFF]/20 to-transparent blur-2xl"
              />

              {/* Outer subtle orbital ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full border border-[#00B8FF]/25"
              />

              {/* Gradient border + transparent portrait over #050B18 studio backdrop */}
              <div className="relative h-full w-full rounded-full bg-gradient-to-br from-[#00B8FF]/85 via-[#477BFF]/65 to-white/20 p-[2.5px] shadow-[0_0_42px_rgba(0,184,255,0.24)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#050B18] ring-[3px] ring-[#050B18]">
                  {/* Subtle dark-navy & electric-blue studio rim lighting */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(0,184,255,0.26),rgba(71,123,255,0.12)_48%,#050B18_85%)]"
                  />
                  <img
                    src={ademPortrait}
                    alt="Adem Ben Mansour"
                    width={460}
                    height={460}
                    loading="eager"
                    decoding="async"
                    className="relative z-10 h-full w-full object-cover object-top"
                  />
                  {/* Soft bottom edge blend into #050B18 */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/4 bg-gradient-to-t from-[#050B18]/85 via-[#050B18]/25 to-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Architecture Stack Grid */}
            <div className="relative z-10 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-white/[0.08] bg-[#070B14]/85 p-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-[#00B8FF]">
                  <Network className="h-3.5 w-3.5" />
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#9AA9BC]">
                    Network
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] font-semibold text-[#F4F7FC]">
                  OpenVPN • QoS
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#070B14]/85 p-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-[#477BFF]">
                  <Cloud className="h-3.5 w-3.5" />
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#9AA9BC]">
                    Orchestrate
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] font-semibold text-[#F4F7FC]">
                  K8s • Docker
                </p>
              </div>
              <div className="rounded-xl border border-white/[0.08] bg-[#070B14]/85 p-2.5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5 text-[#00B8FF]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#9AA9BC]">
                    Automate
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] font-semibold text-[#F4F7FC]">
                  TF • Ansible
                </p>
              </div>
            </div>
          </div>

          {/* Floating Glass Chips positioned safely inside container bounds on sm+ */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="surface-glass absolute -top-3 right-3 z-20 hidden items-center gap-2 rounded-xl border border-[#00B8FF]/30 px-3 py-2 shadow-xl sm:flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#00B8FF]" />
            <span className="font-mono text-[11px] font-medium text-[#F4F7FC]">
              Linux &amp; Secure Nets
            </span>
          </motion.div>

          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            className="surface-glass absolute bottom-20 -left-3 z-20 hidden items-center gap-2 rounded-xl border border-[#477BFF]/35 px-3 py-2 shadow-xl sm:flex"
          >
            <span className="h-2 w-2 rounded-full bg-[#477BFF]" />
            <span className="font-mono text-[11px] font-medium text-[#F4F7FC]">
              CI/CD Pipelines
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Engineering Focus Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto mt-10 w-full max-w-7xl px-5 sm:px-8 lg:mt-12 lg:px-10"
      >
        <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/[0.07] bg-[#0D1423]/55 p-3 backdrop-blur-md sm:grid-cols-4 sm:gap-4 sm:p-4">
          {HERO_PILLARS.map(({ label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-2.5 rounded-xl border border-white/[0.05] bg-[#070B14]/60 px-3 py-2.5"
            >
              <Icon className="h-4 w-4 shrink-0 text-[#00B8FF]" />
              <span className="truncate font-mono text-[11px] font-medium text-[#F4F7FC]/90 sm:text-xs">
                {label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="mt-5 hidden flex-col items-center gap-1 self-center text-[#9AA9BC] transition-colors hover:text-[#00B8FF] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
