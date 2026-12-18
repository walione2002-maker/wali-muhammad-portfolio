'use client';

import React, { useState } from 'react';
import { Code2 } from 'lucide-react';

const TOOLKIT = [
  {
    id: 'frontend',
    shortTitle: 'Frontend',
    group: 'Frontend & UI',
    summary: 'Zero-jank interfaces with editorial type and strict component systems.',
    items: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'HTML5 / CSS3'],
  },
  {
    id: 'commerce',
    shortTitle: 'Product',
    group: 'Commerce & Product',
    summary: 'High-converting cart drawers, state sync, drag-and-drop & vector PDF engines.',
    items: ['D2C Checkout Flows', 'React Context / Zustand', '@dnd-kit', 'React PDF', 'Zod'],
  },
  {
    id: 'platform',
    shortTitle: 'Platform',
    group: 'Platform & SEO',
    summary: 'Edge-cached global delivery, structured schema graphs, and Web Vitals polish.',
    items: ['Cloudflare Pages', 'Vercel Edge', 'Git / GitHub', 'JSON-LD Schema', 'Core Web Vitals'],
  },
];

export function ToolkitTabs() {
  const [activeTab, setActiveTab] = useState(TOOLKIT[0].id);
  const currentGroup = TOOLKIT.find((t) => t.id === activeTab) || TOOLKIT[0];

  return (
    <div className="mt-5 liquid-glass rounded-2xl p-5">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#A7A49D] font-semibold">
          <Code2 className="w-3.5 h-3.5 text-[#FF6B35]" />
          <span>Technical Stack</span>
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Technical stack categories"
        className="grid grid-cols-3 gap-1 p-1 rounded-full liquid-glass-pill mb-4"
      >
        {TOOLKIT.map((tab, idx) => {
          const active = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              id={`toolkit-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="toolkit-tabpanel"
              tabIndex={active ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  setActiveTab(TOOLKIT[(idx + 1) % TOOLKIT.length].id);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  setActiveTab(TOOLKIT[(idx - 1 + TOOLKIT.length) % TOOLKIT.length].id);
                }
              }}
              className={`inline-flex items-center justify-center py-2 px-2 rounded-full text-xs transition-all min-h-[38px] ${
                active
                  ? 'liquid-glass-thumb text-[#F5F2EB] font-semibold'
                  : 'border border-transparent text-[#A7A49D] font-medium hover:text-[#F5F2EB]'
              }`}
            >
              {tab.shortTitle}
            </button>
          );
        })}
      </div>

      <div
        id="toolkit-tabpanel"
        role="tabpanel"
        aria-labelledby={`toolkit-tab-${currentGroup.id}`}
      >
        <p className="text-xs text-[#A7A49D] mb-3 leading-relaxed">
          {currentGroup.summary}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {currentGroup.items.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-mono text-[#F5F2EB]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ToolkitTabs;
