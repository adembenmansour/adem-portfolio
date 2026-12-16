import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowLeftRight,
  BarChart3,
  Blocks,
  Box,
  Boxes,
  Braces,
  Cable,
  CloudCog,
  Code2,
  Component,
  Cpu,
  Database,
  FileCode2,
  FileTerminal,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  Link2,
  Lock,
  MailCheck,
  Network,
  Orbit,
  Radar,
  Rocket,
  Route,
  Server,
  Settings2,
  Share2,
  Shield,
  ShieldCheck,
  Terminal,
  Waypoints,
  Webhook,
  Workflow,
} from 'lucide-react';
import { skillCategories } from '../data/skills';

const ZONE_ICONS = {
  Network,
  CloudCog,
  Activity,
  Blocks,
};

const SKILL_ICONS = {
  Activity,
  ArrowLeftRight,
  BarChart3,
  Blocks,
  Box,
  Boxes,
  Braces,
  Cable,
  Code2,
  Component,
  Cpu,
  Database,
  FileCode2,
  FileTerminal,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  Link2,
  Lock,
  MailCheck,
  Orbit,
  Radar,
  Rocket,
  Route,
  Server,
  Settings2,
  Share2,
  Shield,
  ShieldCheck,
  Terminal,
  Waypoints,
  Webhook,
  Workflow,
};

export default function Skills() {
  const [activeZoneId, setActiveZoneId] = useState('networking');
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const activeZone =
    skillCategories.find((z) => z.id === activeZoneId) || skillCategories[0];
  const ActiveZoneIcon = ZONE_ICONS[activeZone.iconName] || Network;

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#090F1C] py-14 sm:py-16 lg:py-20"
    >
      {/* Engineering Grid & Controlled Ambient Glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-engineering-grid absolute inset-0 opacity-75" />
        <div
          className="absolute top-1/2 left-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[160px] transition-colors duration-500"
          style={{ backgroundColor: `${activeZone.accent}18` }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Control Center Top Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00B8FF]">
              <span className="rounded border border-[#00B8FF]/30 bg-[#00B8FF]/10 px-2 py-0.5 text-[10px]">
                02
              </span>
              <span>Technology Ecosystem</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#F4F7FC] sm:text-4xl lg:text-[2.65rem]">
              Engineering Control Center.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#9AA9BC]">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#070B14]/80 px-3 py-1.5">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: activeZone.accent }}
              />
              Active Bus: <strong className="text-[#F4F7FC]">{activeZone.shortTitle}</strong>
            </span>
            <span className="rounded-lg border border-white/10 bg-[#070B14]/80 px-3 py-1.5">
              {hoveredSkill ? `${hoveredSkill.name} // ${hoveredSkill.tag}` : 'Select or hover any zone'}
            </span>
          </div>
        </div>

        {/* CONTROL CENTER ARCHITECTURE: Central Hub + 4 Connected Domain Zones */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-5">
          {/* LEFT ZONES (01 Networking & 03 Systems) */}
          <div className="space-y-4 lg:col-span-4">
            {[skillCategories[0], skillCategories[2]].map((zone) => (
              <EcosystemZone
                key={zone.id}
                zone={zone}
                isActive={activeZoneId === zone.id}
                onSelect={() => setActiveZoneId(zone.id)}
                onSkillHover={setHoveredSkill}
                align="right"
              />
            ))}
          </div>

          {/* CENTER INTERACTIVE TOPOLOGY HUB */}
          <div className="order-first lg:order-none lg:col-span-4">
            <div className="relative mx-auto flex max-w-[340px] flex-col items-center justify-center rounded-3xl border border-white/[0.1] bg-[#070B14]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl">
              {/* Animated SVG Topology Ring */}
              <svg
                viewBox="0 0 280 280"
                className="h-56 w-56 sm:h-64 sm:w-64"
                fill="none"
                aria-hidden="true"
              >
                {/* Outer dashed bus ring */}
                <motion.circle
                  cx="140"
                  cy="140"
                  r="116"
                  stroke={activeZone.accent}
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '140px', originY: '140px' }}
                />
                {/* Inner solid ring */}
                <circle
                  cx="140"
                  cy="140"
                  r="82"
                  stroke="#1C2E4E"
                  strokeWidth="1.25"
                />
                {/* Diagonal conduits to 4 zones */}
                <line x1="36" y1="54" x2="96" y2="100" stroke={activeZoneId === 'networking' ? '#00B8FF' : '#1E3154'} strokeWidth={activeZoneId === 'networking' ? 2 : 1} />
                <line x1="244" y1="54" x2="184" y2="100" stroke={activeZoneId === 'cloud-devops' ? '#477BFF' : '#1E3154'} strokeWidth={activeZoneId === 'cloud-devops' ? 2 : 1} />
                <line x1="36" y1="226" x2="96" y2="180" stroke={activeZoneId === 'systems-monitoring' ? '#22D3EE' : '#1E3154'} strokeWidth={activeZoneId === 'systems-monitoring' ? 2 : 1} />
                <line x1="244" y1="226" x2="184" y2="180" stroke={activeZoneId === 'development-architecture' ? '#60A5FA' : '#1E3154'} strokeWidth={activeZoneId === 'development-architecture' ? 2 : 1} />

                {/* 4 Corner Domain Nodes */}
                {[
                  { id: 'networking', cx: 36, cy: 54, color: '#00B8FF' },
                  { id: 'cloud-devops', cx: 244, cy: 54, color: '#477BFF' },
                  { id: 'systems-monitoring', cx: 36, cy: 226, color: '#22D3EE' },
                  { id: 'development-architecture', cx: 244, cy: 226, color: '#60A5FA' },
                ].map((node) => {
                  const selected = activeZoneId === node.id;
                  return (
                    <g key={node.id}>
                      {selected && (
                        <circle cx={node.cx} cy={node.cy} r="12" fill={node.color} fillOpacity="0.2" />
                      )}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={selected ? 5.5 : 4}
                        fill={selected ? node.color : '#324A72'}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central Core Readout Overlay */}
              <div className="pointer-events-none absolute top-[116px] flex flex-col items-center text-center sm:top-[126px]">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-[#0D1423] shadow-lg transition-colors duration-300"
                  style={{
                    borderColor: `${activeZone.accent}66`,
                    color: activeZone.accent,
                  }}
                >
                  <ActiveZoneIcon className="h-5 w-5" />
                </div>
                <span className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9AA9BC]">
                  {activeZone.code}
                </span>
                <span className="mt-0.5 font-display text-sm font-bold text-[#F4F7FC]">
                  {activeZone.shortTitle}
                </span>
              </div>

              {/* Quick Quadrant Switcher Buttons */}
              <div className="mt-3 grid w-full grid-cols-2 gap-2">
                {skillCategories.map((zone) => {
                  const selected = activeZoneId === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      className={`rounded-xl border px-2.5 py-2 text-left font-mono text-[10.5px] transition-all ${
                        selected
                          ? 'bg-[#111C30] text-[#F4F7FC]'
                          : 'border-white/[0.07] bg-[#0D1423]/60 text-[#9AA9BC] hover:border-white/20 hover:text-[#F4F7FC]'
                      }`}
                      style={selected ? { borderColor: `${zone.accent}88` } : undefined}
                    >
                      <span className="block text-[9px] opacity-70">{zone.code}</span>
                      <span className="truncate font-semibold">{zone.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT ZONES (02 Cloud & DevOps & 04 Dev & Architecture) */}
          <div className="space-y-4 lg:col-span-4">
            {[skillCategories[1], skillCategories[3]].map((zone) => (
              <EcosystemZone
                key={zone.id}
                zone={zone}
                isActive={activeZoneId === zone.id}
                onSelect={() => setActiveZoneId(zone.id)}
                onSkillHover={setHoveredSkill}
                align="left"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EcosystemZone({ zone, isActive, onSelect, onSkillHover }) {
  const ZoneIcon = ZONE_ICONS[zone.iconName] || Network;

  return (
    <motion.div
      onMouseEnter={onSelect}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className={`group relative cursor-pointer rounded-2xl border p-5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8FF] ${
        isActive
          ? 'bg-[#111C30]/95 shadow-[0_18px_48px_rgba(0,0,0,0.45)]'
          : 'border-white/[0.08] bg-[#0D1423]/65 opacity-85 hover:opacity-100'
      }`}
      style={isActive ? { borderColor: `${zone.accent}70` } : undefined}
    >
      {/* Zone Header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
        <div className="flex items-center gap-3">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#070B14]"
            style={{ color: zone.accent }}
          >
            <ZoneIcon className="h-4 w-4" />
          </span>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: zone.accent }}>
              {zone.code}
            </span>
            <h3 className="font-display text-base font-bold text-[#F4F7FC]">
              {zone.title}
            </h3>
          </div>
        </div>
        <span
          className={`h-2 w-2 rounded-full transition-transform duration-300 ${
            isActive ? 'scale-125' : 'opacity-40'
          }`}
          style={{ backgroundColor: zone.accent }}
        />
      </div>

      {/* Connected Node Chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {zone.skills.map((skill) => {
          const Icon = SKILL_ICONS[skill.icon] || Cpu;
          return (
            <span
              key={skill.name}
              onMouseEnter={() => onSkillHover(skill)}
              onMouseLeave={() => onSkillHover(null)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#070B14]/85 px-2.5 py-1.5 text-xs font-medium text-[#F4F7FC] transition-all duration-150 hover:-translate-y-0.5 hover:border-white/25"
            >
              <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: zone.accent }} />
              <span>{skill.name}</span>
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}
