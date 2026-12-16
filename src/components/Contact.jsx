import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const EMAIL_ADDRESS = 'adembenmansour99@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [composerOpen, setComposerOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (values.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Message must be at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: `Opened your email client with a pre-filled draft to ${EMAIL_ADDRESS} (no backend mailer is configured). You can also copy the draft below.`,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyDraft = async () => {
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        text: 'Fill out all fields validly before copying your message draft.',
      });
      return;
    }
    const formatted = `To: ${EMAIL_ADDRESS}\nFrom: ${formData.name.trim()} <${formData.email.trim()}>\n\n${formData.message.trim()}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.08] bg-gradient-to-b from-[#081226] via-[#0B1C3D] to-[#070B14] py-16 sm:py-20 lg:py-24"
    >
      {/* Strong Blue Gradient & Decorative Network Graphics */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-engineering-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-24 left-1/2 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-[#00B8FF]/[0.16] blur-[160px]" />
        <div className="absolute bottom-0 left-1/4 h-[380px] w-[520px] rounded-full bg-[#477BFF]/[0.18] blur-[150px]" />

        {/* Subtle Decorative SVG Network Horizon */}
        <svg
          viewBox="0 0 1200 320"
          className="absolute inset-x-0 bottom-0 w-full opacity-35"
          fill="none"
        >
          <path
            d="M0 240 Q 300 120 600 220 T 1200 160"
            stroke="#00B8FF"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <path
            d="M0 280 Q 360 170 720 250 T 1200 200"
            stroke="#477BFF"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
          <circle cx="300" cy="180" r="3.5" fill="#00B8FF" />
          <circle cx="600" cy="220" r="4" fill="#477BFF" />
          <circle cx="930" cy="195" r="3.5" fill="#00B8FF" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Monumental Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-[#00B8FF]">
            <span className="rounded border border-[#00B8FF]/35 bg-[#00B8FF]/15 px-2 py-0.5 text-[10px]">
              06
            </span>
            <span>Final Transmission</span>
          </div>

          <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-[#F4F7FC] sm:text-5xl lg:text-[4.25rem]">
            Let&apos;s Engineer{' '}
            <span className="bg-gradient-to-r from-[#00B8FF] via-[#6EC6FF] to-[#477BFF] bg-clip-text text-transparent">
              What&apos;s Next.
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9AA9BC] sm:text-base">
            I&apos;m always interested in learning, collaborating, and exploring opportunities in
            networking, cloud computing, and DevOps — including PFE internships.
          </p>
        </motion.div>

        {/* Interactive Email CTA Command Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mt-8 flex flex-col justify-between gap-5 border-y border-white/[0.12] py-6 lg:flex-row lg:items-center"
        >
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${EMAIL_ADDRESS}`}
              className="group inline-flex items-center gap-3.5 rounded-2xl bg-gradient-to-r from-[#00B8FF] to-[#477BFF] px-6 py-4 text-sm font-bold text-[#070B14] shadow-[0_14px_40px_rgba(0,184,255,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(0,184,255,0.45)] sm:text-base"
            >
              <Mail className="h-5 w-5" />
              <span className="break-all">{EMAIL_ADDRESS}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#070B14]/75 px-4 py-4 font-mono text-xs font-medium text-[#F4F7FC] backdrop-blur-md transition-colors hover:border-[#00B8FF]/50 hover:text-[#00B8FF]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span className="text-emerald-300">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Conduits: GitHub, LinkedIn, Tunisia */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/adembenmansour"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#070B14]/70 px-4 py-3 text-xs font-semibold text-[#F4F7FC] transition-all hover:-translate-y-0.5 hover:border-[#00B8FF]/50"
            >
              <GitHubIcon className="h-4 w-4 text-[#00B8FF]" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9AA9BC]" />
            </a>

            <a
              href="https://www.linkedin.com/in/adem-ben-mansour-ba890a251/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#070B14]/70 px-4 py-3 text-xs font-semibold text-[#F4F7FC] transition-all hover:-translate-y-0.5 hover:border-[#477BFF]/55"
            >
              <LinkedInIcon className="h-4 w-4 text-[#477BFF]" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#9AA9BC]" />
            </a>

            <span className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#070B14]/55 px-4 py-3 font-mono text-xs text-[#9AA9BC]">
              <MapPin className="h-3.5 w-3.5 text-[#00B8FF]" />
              <span>Tunisia</span>
            </span>
          </div>
        </motion.div>

        {/* Secondary Interactive Quick-Message Drawer (preserves validated form + mailto fallback) */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setComposerOpen((prev) => !prev)}
            aria-expanded={composerOpen}
            className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#9AA9BC] transition-colors hover:text-[#00B8FF]"
          >
            <span>{composerOpen ? 'Hide Message Composer' : 'Or Write a Message Directly'}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                composerOpen ? 'rotate-180 text-[#00B8FF]' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {composerOpen && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                noValidate
                className="overflow-hidden"
              >
                <div className="mt-6 rounded-2xl border border-white/[0.1] bg-[#070B14]/80 p-6 backdrop-blur-xl sm:p-8">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-4">
                    <p className="text-xs text-[#9AA9BC]">
                      Validates locally and opens your email client via{' '}
                      <code className="font-mono text-[#00B8FF]">mailto:</code> fallback.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9AA9BC]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-xl border bg-[#0D1423]/90 px-4 py-3 text-sm text-[#F4F7FC] placeholder-[#9AA9BC]/45 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-rose-500/60 focus:ring-rose-500/35'
                            : 'border-white/10 focus:border-[#00B8FF] focus:ring-[#00B8FF]/25'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9AA9BC]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full rounded-xl border bg-[#0D1423]/90 px-4 py-3 text-sm text-[#F4F7FC] placeholder-[#9AA9BC]/45 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-rose-500/60 focus:ring-rose-500/35'
                            : 'border-white/10 focus:border-[#00B8FF] focus:ring-[#00B8FF]/25'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-[#9AA9BC]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project, PFE opportunity, or collaboration idea..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full resize-y rounded-xl border bg-[#0D1423]/90 px-4 py-3 text-sm text-[#F4F7FC] placeholder-[#9AA9BC]/45 focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-rose-500/60 focus:ring-rose-500/35'
                          : 'border-white/10 focus:border-[#00B8FF] focus:ring-[#00B8FF]/25'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`mt-5 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                        status.type === 'success'
                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                          : 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                      }`}
                    >
                      {status.type === 'success' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      )}
                      <span>{status.text}</span>
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0D1423] px-4 py-3 text-xs font-semibold text-[#9AA9BC] transition-colors hover:border-[#00B8FF]/40 hover:text-[#F4F7FC]"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Draft</span>
                        </>
                      )}
                    </button>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00B8FF] to-[#477BFF] px-5 py-3 text-xs font-bold text-[#070B14] transition-all hover:-translate-y-0.5"
                    >
                      <span>Compose Email</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
