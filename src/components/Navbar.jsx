import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-white/[0.08] bg-[#070B14]/84 shadow-[0_10px_36px_rgba(0,0,0,0.48)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00B8FF] via-[#3AA5FF] to-[#477BFF]"
      />

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group flex items-center gap-3 rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8FF]/60"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-[#0D1423] font-mono text-xs font-semibold text-[#00B8FF] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-200 group-hover:border-[#00B8FF]/50 group-hover:bg-[#111C30] group-hover:shadow-[0_0_18px_rgba(0,184,255,0.2)]">
            &lt;/&gt;
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F7FC] transition-colors group-hover:text-white sm:text-[15px]">
              ADEM BEN MANSOUR
            </span>
            <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#9AA9BC]/70 sm:block">
              Network • Cloud • DevOps
            </span>
          </div>
        </a>

        {/* Desktop Links (1024px+ so 768px tablet stays spacious and uncrowded) */}
        <div className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0D1423]/75 p-1 backdrop-blur-md">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`relative block rounded-full px-4 py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                      isActive ? 'text-[#F4F7FC]' : 'text-[#9AA9BC] hover:text-[#F4F7FC]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#00B8FF]/35 bg-gradient-to-r from-[#00B8FF]/18 to-[#477BFF]/18 shadow-[0_0_20px_rgba(0,184,255,0.14)]"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="ml-3 flex items-center gap-2 border-l border-white/10 pl-4">
            <a
              href="https://github.com/adembenmansour"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Adem Ben Mansour on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1423]/80 text-[#9AA9BC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00B8FF]/45 hover:text-[#F4F7FC]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/adem-ben-mansour-ba890a251/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Adem Ben Mansour on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0D1423]/80 text-[#9AA9BC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#477BFF]/50 hover:text-[#F4F7FC]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="https://github.com/adembenmansour"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1423] text-[#9AA9BC] transition-colors hover:border-[#00B8FF]/40 hover:text-[#F4F7FC] sm:flex"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/adem-ben-mansour-ba890a251/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#0D1423] text-[#9AA9BC] transition-colors hover:border-[#477BFF]/45 hover:text-[#F4F7FC] sm:flex"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0D1423] text-[#F4F7FC] transition-colors hover:border-[#00B8FF]/40"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Responsive Tablet / Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#070B14]/96 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-5 py-5 sm:px-8">
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-[#00B8FF]/30 bg-[#111C30] text-[#F4F7FC]'
                          : 'border border-transparent text-[#9AA9BC] hover:bg-[#0D1423] hover:text-[#F4F7FC]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] text-[#00B8FF]/75">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00B8FF] shadow-[0_0_8px_#00B8FF]" />
                      )}
                    </a>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center gap-3 border-t border-white/[0.07] pt-4 sm:hidden">
                <a
                  href="https://github.com/adembenmansour"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0D1423] py-2.5 text-xs font-medium text-[#F4F7FC] transition-colors hover:border-[#00B8FF]/40"
                >
                  <GitHubIcon className="h-4 w-4 text-[#00B8FF]" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/adem-ben-mansour-ba890a251/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0D1423] py-2.5 text-xs font-medium text-[#F4F7FC] transition-colors hover:border-[#477BFF]/40"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#477BFF]" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
