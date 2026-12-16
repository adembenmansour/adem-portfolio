import { ArrowUp, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#070B14] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:px-8 md:flex-row lg:px-10">
        {/* Brand */}
        <div className="flex items-center gap-3 text-center md:text-left">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0D1423] font-mono text-xs font-semibold text-[#00B8FF]">
            &lt;/&gt;
          </span>
          <div>
            <p className="font-display text-sm font-bold tracking-[0.14em] text-[#F4F7FC]">
              ADEM BEN MANSOUR
            </p>
            <p className="font-mono text-[11px] text-[#9AA9BC]">
              Network Engineering | Cloud &amp; DevOps
            </p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/adembenmansour"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0D1423] px-3 py-2 text-xs font-medium text-[#9AA9BC] transition-colors hover:border-[#00B8FF]/40 hover:text-[#F4F7FC]"
          >
            <GitHubIcon className="h-3.5 w-3.5 text-[#00B8FF]" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/adem-ben-mansour-ba890a251/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0D1423] px-3 py-2 text-xs font-medium text-[#9AA9BC] transition-colors hover:border-[#477BFF]/45 hover:text-[#F4F7FC]"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-[#477BFF]" />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:adembenmansour99@gmail.com"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0D1423] px-3 py-2 text-xs font-medium text-[#9AA9BC] transition-colors hover:border-[#00B8FF]/40 hover:text-[#F4F7FC]"
          >
            <Mail className="h-3.5 w-3.5 text-[#00B8FF]" />
            <span>Email</span>
          </a>
        </div>

        {/* Copyright & Back to Top */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
          <p className="text-xs text-[#9AA9BC]/85">
            &copy; 2026 Adem Ben Mansour. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D1423] px-3 py-1.5 text-xs font-medium text-[#9AA9BC] transition-all hover:-translate-y-0.5 hover:border-[#00B8FF]/40 hover:text-[#F4F7FC]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#00B8FF] transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
