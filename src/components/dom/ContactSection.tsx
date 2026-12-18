'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { BUDGET_OPTIONS } from '@/data/pricing';
import { SpotlightCard } from '@/components/dom/SpotlightCard';
import { Reveal } from '@/components/dom/Reveal';

const SCOPE_OPTIONS = [
  'Website / Flagship',
  'E-Commerce Store',
  'SaaS / Web App',
  'Consultation',
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [scope, setScope] = useState(SCOPE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [selectedPkgNote, setSelectedPkgNote] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qScope = params.get('scope');
    const qBudget = params.get('budget');
    if (qScope && SCOPE_OPTIONS.includes(qScope)) setScope(qScope);
    if (qBudget && BUDGET_OPTIONS.includes(qBudget)) setBudget(qBudget);

    const onSelectPackage = (ev: Event) => {
      const detail = (
        ev as CustomEvent<{ scope?: string; budget?: string; packageName?: string }>
      ).detail;
      if (!detail) return;
      if (detail.scope && SCOPE_OPTIONS.includes(detail.scope)) setScope(detail.scope);
      if (detail.budget && BUDGET_OPTIONS.includes(detail.budget)) setBudget(detail.budget);
      if (detail.packageName) {
        setSelectedPkgNote(`50% Off Deal Selected: ${detail.packageName}`);
      }
    };

    window.addEventListener('select-package', onSelectPackage);
    return () => window.removeEventListener('select-package', onSelectPackage);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const buildMessageBody = () =>
    `Hi Wali,\n\nName: ${name || 'Prospective Client'}\nEmail: ${email || 'Not provided'}\nProject Type: ${scope}\nEstimated Budget: ${budget}\n\nProject Brief:\n${message || 'Would like to discuss a project.'}`;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project Inquiry: ${scope} — ${name || 'New Client'}`);
    const body = encodeURIComponent(buildMessageBody());
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setStatusNotice('Opening your email app with your pre-filled brief.');
    setTimeout(() => setStatusNotice(null), 4000);
  };

  const handleWhatsAppSend = () => {
    const phoneDigits = SITE_CONFIG.phone.replace(/\D/g, '');
    const text = encodeURIComponent(buildMessageBody());
    window.open(`https://wa.me/${phoneDigits}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#0C0C10]/90 text-[#F5F2EB] pt-16 sm:pt-24 pb-16 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Zero-blur static radial glow behind inquiry portal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[340px] bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.14)_0%,transparent_70%)]"
      />

      <div className="site-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Channels & Positioning */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full liquid-glass-pill text-xs font-mono text-[#F5F2EB] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                <span>Open for freelance &amp; contract work</span>
              </div>

              <h2
                id="contact-heading"
                className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F5F2EB]"
              >
                Have a project in mind?{' '}
                <span className="font-serif italic font-normal text-ember-shimmer">
                  Let&apos;s build it properly.
                </span>
              </h2>

              <p className="mt-4 text-sm sm:text-base text-[#A7A49D] leading-relaxed max-w-md">
                Tell me what you&apos;re launching — whether it&apos;s a brand flagship, an online
                storefront, or a custom Next.js application. Direct reply within 24 hours.
              </p>

              {/* Direct Channels */}
              <div className="mt-8 space-y-3.5">
                {/* Email with Copy */}
                <div className="p-4 rounded-xl studio-glass flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#8E8A82]">
                      Direct Email
                    </div>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-sm sm:text-base font-mono text-[#F5F2EB] hover:text-[#FF814E] transition-colors truncate block mt-0.5"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-mono text-[#F5F2EB] shrink-0 transition-colors min-h-[38px]"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34D399]" />
                        <span className="text-[#34D399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* WhatsApp Direct */}
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl studio-glass hover:border-[#10B981]/55 flex items-center justify-between gap-3 transition-colors group"
                >
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#34D399]">
                      WhatsApp · Fastest Reply
                    </div>
                    <div className="text-sm sm:text-base font-mono text-[#F5F2EB] mt-0.5">
                      {SITE_CONFIG.phone}
                    </div>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 group-hover:bg-[#10B981] text-[#34D399] group-hover:text-[#09090B] flex items-center justify-center transition-colors shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </span>
                </a>
              </div>

              {/* Social Links */}
              <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-mono">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D2CFC4] hover:text-[#FF814E] border-b border-white/15 hover:border-[#FF814E] pb-1 transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D2CFC4] hover:text-[#FF814E] border-b border-white/15 hover:border-[#FF814E] pb-1 transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-xs text-[#8E8A82]">Karachi · PKT (UTC+5)</span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: High-Contrast Studio Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <SpotlightCard className="p-6 sm:p-8">
                <form onSubmit={handleEmailSubmit} className="space-y-5">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#F5F2EB]">
                        Project Brief
                      </h3>
                      {selectedPkgNote && (
                        <p className="text-xs font-mono text-[#34D399] mt-1">
                          {selectedPkgNote}
                        </p>
                      )}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FF6B35]/15 border border-[#FF6B35]/35 text-[11px] font-mono text-[#FF814E] font-semibold shrink-0">
                      50% Off Active
                    </span>
                  </div>

                  {/* Project Scope */}
                  <div role="radiogroup" aria-labelledby="project-type-label">
                    <span
                      id="project-type-label"
                      className="text-xs font-mono uppercase tracking-wider text-[#A7A49D] block mb-2.5"
                    >
                      Project Type
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {SCOPE_OPTIONS.map((item) => {
                        const active = scope === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            onClick={() => setScope(item)}
                            className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-left border transition-all min-h-[42px] ${
                              active
                                ? 'bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] border-transparent font-bold shadow-[0_0_18px_rgba(255,107,53,0.28)]'
                                : 'bg-[#09090C] text-[#D2CFC4] border-white/10 hover:border-white/30'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="text-xs font-mono uppercase tracking-wider text-[#A7A49D] block mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Sarah Khan"
                        className="w-full px-4 py-3 rounded-xl bg-[#09090C]/90 border border-white/15 text-[#F5F2EB] placeholder:text-[#8E8A82] text-base sm:text-sm focus:border-[#FF6B35] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="text-xs font-mono uppercase tracking-wider text-[#A7A49D] block mb-1.5"
                      >
                        Your Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#09090C]/90 border border-white/15 text-[#F5F2EB] placeholder:text-[#8E8A82] text-base sm:text-sm focus:border-[#FF6B35] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label
                      htmlFor="inquiry-budget"
                      className="text-xs font-mono uppercase tracking-wider text-[#A7A49D] block mb-1.5"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="inquiry-budget"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#09090C]/90 border border-white/15 text-[#F5F2EB] text-base sm:text-sm focus:border-[#FF6B35] focus:outline-none transition-colors"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b} className="bg-[#09090C] text-[#F5F2EB]">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Details */}
                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="text-xs font-mono uppercase tracking-wider text-[#A7A49D] block mb-1.5"
                    >
                      What are you building?
                    </label>
                    <textarea
                      id="inquiry-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your goals, timeline, or links to reference sites..."
                      className="w-full px-4 py-3 rounded-xl bg-[#09090C]/90 border border-white/15 text-[#F5F2EB] placeholder:text-[#8E8A82] text-base sm:text-sm focus:border-[#FF6B35] focus:outline-none resize-none transition-colors"
                    />
                  </div>

                  {statusNotice && (
                    <p className="text-xs font-mono text-[#34D399]" role="status">
                      {statusNotice}
                    </p>
                  )}

                  {/* Dual Actions */}
                  <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] hover:brightness-110 text-[#09090B] text-sm font-bold transition-all shadow-[0_0_26px_rgba(255,107,53,0.3)]"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppSend}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full bg-[#F5F2EB] hover:bg-white text-[#09090B] text-sm font-bold transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </button>
                  </div>
                </form>
              </SpotlightCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
