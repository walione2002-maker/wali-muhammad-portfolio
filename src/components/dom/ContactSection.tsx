'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Send } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { BUDGET_OPTIONS } from '@/data/pricing';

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
    // Support query params when arriving from subpage package selection
    const params = new URLSearchParams(window.location.search);
    const qScope = params.get('scope');
    const qBudget = params.get('budget');
    if (qScope && SCOPE_OPTIONS.includes(qScope)) setScope(qScope);
    if (qBudget && BUDGET_OPTIONS.includes(qBudget)) setBudget(qBudget);

    const onSelectPackage = (ev: Event) => {
      const detail = (ev as CustomEvent<{ scope?: string; budget?: string; packageName?: string }>).detail;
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
    const text = encodeURIComponent(buildMessageBody());
    window.open(`https://wa.me/923158567369?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#111110] text-[#F7F6F2] pt-16 sm:pt-24 pb-16"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Channels & Positioning */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1C1C1A] border border-[#2D2D2A] text-xs font-mono text-[#D2CFC4] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
              <span>Open for freelance &amp; contract work</span>
            </div>

            <h2
              id="contact-heading"
              className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.06] text-[#F7F6F2]"
            >
              Have a project in mind?{' '}
              <span className="font-serif italic font-normal text-[#E96C49]">
                Let&apos;s build it properly.
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-[#B8B5AC] leading-relaxed max-w-md">
              Tell me what you&apos;re launching — whether it&apos;s a brand website, an online
              storefront, or a custom Next.js application. I respond directly within 24 hours.
            </p>

            {/* Direct Channels */}
            <div className="mt-8 space-y-3.5">
              {/* Email with Copy */}
              <div className="p-4 rounded-xl bg-[#191917] border border-[#2B2B28] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9E9B92]">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm sm:text-base font-mono text-[#F7F6F2] hover:text-[#E96C49] transition-colors truncate block mt-0.5"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#242421] hover:bg-[#30302C] text-xs font-mono text-[#F7F6F2] shrink-0 transition-colors min-h-[38px]"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#22C55E]" />
                      <span>Copied</span>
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
                className="p-4 rounded-xl bg-[#191917] border border-[#2B2B28] hover:border-[#22C55E]/60 flex items-center justify-between gap-3 transition-colors group"
              >
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#22C55E]">
                    WhatsApp · Fastest Reply
                  </div>
                  <div className="text-sm sm:text-base font-mono text-[#F7F6F2] mt-0.5">
                    {SITE_CONFIG.phone}
                  </div>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#242421] group-hover:bg-[#22C55E] text-[#F7F6F2] group-hover:text-[#111110] flex items-center justify-center transition-colors shrink-0">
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
                className="inline-flex items-center gap-1.5 text-[#D2CFC4] hover:text-white border-b border-[#3A3A35] hover:border-white pb-1 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D2CFC4] hover:text-white border-b border-[#3A3A35] hover:border-white pb-1 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-xs text-[#8C8980]">Karachi · PKT (UTC+5)</span>
            </div>
          </div>

          {/* Right Column: Inline Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleEmailSubmit}
              className="bg-[#191917] border border-[#2B2B28] rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#2B2B28] gap-3">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F7F6F2]">
                    Project Brief
                  </h3>
                  {selectedPkgNote && (
                    <p className="text-xs font-mono text-[#22C55E] mt-1">{selectedPkgNote}</p>
                  )}
                </div>
                <span className="text-xs font-mono text-[#E96C49] shrink-0">50% Off Active</span>
              </div>

              {/* Project Scope */}
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#B8B5AC] block mb-2.5">
                  Project Type
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SCOPE_OPTIONS.map((item) => {
                    const active = scope === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setScope(item)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-left border transition-colors min-h-[42px] ${
                          active
                            ? 'bg-[#F7F6F2] text-[#111110] border-[#F7F6F2]'
                            : 'bg-[#111110] text-[#D2CFC4] border-[#2D2D2A] hover:border-[#52524C]'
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
                    className="text-xs font-mono uppercase tracking-wider text-[#B8B5AC] block mb-1.5"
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
                    className="w-full px-4 py-3 rounded-xl bg-[#111110] border border-[#2D2D2A] text-[#F7F6F2] placeholder:text-[#73726B] text-sm focus:border-[#E96C49] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-email"
                    className="text-xs font-mono uppercase tracking-wider text-[#B8B5AC] block mb-1.5"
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
                    className="w-full px-4 py-3 rounded-xl bg-[#111110] border border-[#2D2D2A] text-[#F7F6F2] placeholder:text-[#73726B] text-sm focus:border-[#E96C49] focus:outline-none"
                  />
                </div>
              </div>

              {/* Budget */}
              <div>
                <label
                  htmlFor="inquiry-budget"
                  className="text-xs font-mono uppercase tracking-wider text-[#B8B5AC] block mb-1.5"
                >
                  Estimated Budget
                </label>
                <select
                  id="inquiry-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#111110] border border-[#2D2D2A] text-[#F7F6F2] text-sm focus:border-[#E96C49] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              {/* Details */}
              <div>
                <label
                  htmlFor="inquiry-message"
                  className="text-xs font-mono uppercase tracking-wider text-[#B8B5AC] block mb-1.5"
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
                  className="w-full px-4 py-3 rounded-xl bg-[#111110] border border-[#2D2D2A] text-[#F7F6F2] placeholder:text-[#73726B] text-sm focus:border-[#E96C49] focus:outline-none resize-none"
                />
              </div>

              {statusNotice && (
                <p className="text-xs font-mono text-[#22C55E]" role="status">
                  {statusNotice}
                </p>
              )}

              {/* Dual Actions */}
              <div className="pt-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full bg-[#C84B28] hover:bg-[#AE3D1D] text-white text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send via Email</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-full bg-[#F7F6F2] hover:bg-white text-[#111110] text-sm font-semibold transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send on WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
