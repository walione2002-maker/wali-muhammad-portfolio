'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECT_SUMMARIES } from '@/data/projects-summary';
import { ProjectCard } from '@/components/dom/ProjectCard';
import { SpotlightCard } from '@/components/dom/SpotlightCard';
import { Reveal } from '@/components/dom/Reveal';
import { ProjectPicture } from '@/components/dom/ProjectPicture';
import { type ProjectFilterGroup } from '@/types';

const FILTER_TABS: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: `All Work (${PROJECT_SUMMARIES.length})` },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'apps', label: 'SaaS & Web Apps' },
  { id: 'commercial', label: 'Commercial & Events' },
];

export function WorkShowcase({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState<ProjectFilterGroup>('all');

  const filtered =
    filter === 'all'
      ? PROJECT_SUMMARIES
      : PROJECT_SUMMARIES.filter((project) => project.filterGroup === filter);

  const featuredList = filter === 'all' ? filtered.filter((p) => p.featured) : filtered;
  const secondaryList = filter === 'all' ? filtered.filter((p) => !p.featured) : [];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className={`${standalone ? 'pt-10 sm:pt-14 pb-16 sm:pb-24' : 'py-16 sm:py-24'} relative text-[#F5F2EB]`}
    >
      <div className="site-container">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              {standalone && (
                <nav
                  aria-label="Breadcrumb"
                  className="mb-5 text-xs font-mono text-[#8E8A82] flex items-center gap-2"
                >
                  <Link href="/" className="hover:text-[#F5F2EB] transition-colors">
                    Home
                  </Link>
                  <span>/</span>
                  <span className="text-[#FF6B35] font-medium">Work</span>
                </nav>
              )}
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B35] font-semibold mb-2.5">
                {standalone ? 'Portfolio Index' : '01 / Selected Work'}
              </div>
              {standalone ? (
                <h1
                  id="work-heading"
                  className="text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F5F2EB]"
                >
                  Shipped websites &amp;{' '}
                  <span className="font-serif italic font-normal text-ember-shimmer">
                    live products.
                  </span>
                </h1>
              ) : (
                <h2
                  id="work-heading"
                  className="text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.08] text-[#F5F2EB]"
                >
                  Shipped websites &amp;{' '}
                  <span className="font-serif italic font-normal text-ember-shimmer">
                    live products.
                  </span>
                </h2>
              )}
              <p className="mt-3 text-sm sm:text-base text-[#A7A49D] max-w-2xl leading-relaxed">
                Every build is live in production with verifiable source code — spanning D2C
                e-commerce, SaaS career tools, corporate summits, and commercial showrooms.
              </p>
            </div>

            {!standalone && (
              <Link
                href="/work"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full liquid-glass-btn text-sm font-medium text-[#F5F2EB] self-start lg:self-end shrink-0"
              >
                <span>All Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </Reveal>

        {/* Category Filter Bar (Liquid Glass Segmented Pill, horizontal-scroll friendly on mobile) */}
        <div className="mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex items-center gap-1 p-1.5 rounded-full liquid-glass-pill min-w-max"
          >
            {FILTER_TABS.map((tab, tabIdx) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`work-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="work-tabpanel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setFilter(tab.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') {
                      e.preventDefault();
                      setFilter(FILTER_TABS[(tabIdx + 1) % FILTER_TABS.length].id);
                    } else if (e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setFilter(FILTER_TABS[(tabIdx - 1 + FILTER_TABS.length) % FILTER_TABS.length].id);
                    }
                  }}
                  className={`inline-flex items-center justify-center px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm transition-all whitespace-nowrap ${
                    active
                      ? 'liquid-glass-thumb text-[#F5F2EB] font-semibold'
                      : 'border border-transparent text-[#A7A49D] font-medium hover:text-[#F5F2EB]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Editorial Spotlight Cards */}
        <div
          id="work-tabpanel"
          role="tabpanel"
          aria-labelledby={`work-tab-${filter}`}
        >
        <div className="space-y-6 sm:space-y-7">
          {featuredList.map((project, idx) => (
            <Reveal key={project.id} delay={Math.min(idx * 60, 180)}>
              <ProjectCard project={project} reversed={idx % 2 === 1} />
            </Reveal>
          ))}
        </div>

        {/* Specialized Live Builds (3-column cohesive dark studio bento) */}
        {secondaryList.length > 0 && (
          <Reveal>
            <div className="mt-14 sm:mt-16 pt-12 border-t border-white/[0.08]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#F5F2EB]">
                    Specialized Client &amp; Event Builds
                  </h3>
                  <p className="text-sm text-[#A7A49D] mt-1">
                    Additional live commercial platforms, B2B showrooms, and bespoke motion suites.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {secondaryList.map((proj) => (
                  <SpotlightCard
                    key={proj.id}
                    as="article"
                    className="flex flex-col justify-between group"
                  >
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        {/* Recessed Uniform Dark Studio Screen */}
                        <div className="p-2.5 bg-[#09090C] border-b border-white/[0.08]">
                          <Link
                            href={`/work/${proj.id}`}
                            className="block relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0D0D11] ring-1 ring-inset ring-white/15"
                          >
                            <ProjectPicture
                              imageSlug={proj.imageSlug}
                              alt={`Screenshot of ${proj.title}`}
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/20 via-transparent to-white/[0.03]"
                            />
                          </Link>
                        </div>

                        <div className="p-5 sm:p-6">
                          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#8E8A82] mb-2">
                            <span className="text-[#FF814E] font-semibold">{proj.category}</span>
                            <span>{proj.year}</span>
                          </div>

                          <h4 className="text-lg sm:text-xl font-bold text-[#F5F2EB] tracking-tight">
                            <Link
                              href={`/work/${proj.id}`}
                              className="hover:text-[#FF814E] transition-colors"
                            >
                              {proj.title}
                            </Link>
                          </h4>

                          <p className="mt-2 text-sm text-[#A7A49D] leading-relaxed line-clamp-3">
                            {proj.description}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {proj.stack.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#D2CFC4]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-5 sm:px-6 py-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                        <Link
                          href={`/work/${proj.id}`}
                          className="text-xs font-medium text-[#F5F2EB] hover:text-[#FF814E] inline-flex items-center gap-1 min-h-[36px] transition-colors"
                        >
                          <span>Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>

                        <div className="flex items-center gap-2">
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 text-[#8E8A82] hover:text-[#F5F2EB] transition-colors min-h-[36px] inline-flex items-center"
                              aria-label={`${proj.title} GitHub`}
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#F5F2EB] text-[#09090B] hover:bg-[#FF6B35] text-xs font-semibold transition-colors min-h-[36px]"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </Reveal>
        )}
        </div>
      </div>
    </section>
  );
}

export default WorkShowcase;
