'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { ProjectCard } from '@/components/dom/ProjectCard';
import { type ProjectFilterGroup } from '@/types';

const FILTER_TABS: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: `All Work (${PROJECTS.length})` },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'apps', label: 'SaaS & Web Apps' },
  { id: 'commercial', label: 'Commercial & Events' },
];

export function WorkShowcase({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState<ProjectFilterGroup>('all');

  const filtered =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === filter);

  const featuredList = filter === 'all' ? filtered.filter((p) => p.featured) : filtered;
  const secondaryList = filter === 'all' ? filtered.filter((p) => !p.featured) : [];

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className={`${standalone ? 'pt-10 sm:pt-14 pb-16 sm:pb-24' : 'py-16 sm:py-24'} bg-[#F7F6F2] text-[#111110]`}
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            {standalone && (
              <nav
                aria-label="Breadcrumb"
                className="mb-5 text-xs font-mono text-[#73726B] flex items-center gap-2"
              >
                <Link href="/" className="hover:text-[#111110] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <span className="text-[#C84B28] font-medium">Work</span>
              </nav>
            )}
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B28] font-semibold mb-2.5">
              {standalone ? 'Portfolio Index' : '01 / Selected Work'}
            </div>
            {standalone ? (
              <h1
                id="work-heading"
                className="text-4xl sm:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111110]"
              >
                Shipped websites &amp;{' '}
                <span className="font-serif italic font-normal text-[#52524C]">
                  live products.
                </span>
              </h1>
            ) : (
              <h2
                id="work-heading"
                className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111110]"
              >
                Shipped websites &amp;{' '}
                <span className="font-serif italic font-normal text-[#52524C]">
                  live products.
                </span>
              </h2>
            )}
            <p className="mt-3 text-sm sm:text-base text-[#52524C] max-w-2xl leading-relaxed">
              Every project below is live in production with verifiable source code — spanning D2C
              e-commerce, SaaS career tools, corporate summits, and commercial catalogs.
            </p>
          </div>

          {!standalone && (
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-full bg-white border border-[#D8D4CA] hover:border-[#111110] text-sm font-medium text-[#111110] transition-colors self-start lg:self-end shrink-0"
            >
              <span>All Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-medium transition-all border ${
                  active
                    ? 'bg-[#111110] text-[#F7F6F2] border-[#111110]'
                    : 'bg-white text-[#52524C] border-[#E2DFD6] hover:border-[#111110] hover:text-[#111110]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Featured Editorial Cards */}
        <div className="space-y-6 sm:space-y-8">
          {featuredList.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              reversed={idx % 2 === 1}
            />
          ))}
        </div>

        {/* Specialized Live Builds (3-column compact grid when viewing All) */}
        {secondaryList.length > 0 && (
          <div className="mt-14 sm:mt-16 pt-12 border-t border-[#E2DFD6]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-7">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111110]">
                  Specialized Client &amp; Event Builds
                </h3>
                <p className="text-sm text-[#52524C] mt-1">
                  Additional live commercial platforms, showrooms, and bespoke motion suites.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {secondaryList.map((proj) => (
                <article
                  key={proj.id}
                  className="bg-white border border-[#E2DFD6] hover:border-[#C5C0B4] rounded-2xl overflow-hidden flex flex-col justify-between transition-all shadow-[0_4px_16px_rgba(17,17,16,0.03)] hover:shadow-[0_12px_30px_rgba(17,17,16,0.07)] group"
                >
                  <div>
                    <Link
                      href={`/work/${proj.id}`}
                      className="block relative aspect-[16/10] w-full overflow-hidden border-b border-[#E2DFD6] bg-[#EFECE5]"
                    >
                      <Image
                        src={proj.image}
                        alt={`Screenshot of ${proj.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        unoptimized
                      />
                    </Link>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#73726B] mb-2">
                        <span className="text-[#C84B28] font-semibold">{proj.category}</span>
                        <span>{proj.year}</span>
                      </div>

                      <h4 className="text-lg sm:text-xl font-bold text-[#111110] tracking-tight">
                        <Link
                          href={`/work/${proj.id}`}
                          className="hover:text-[#C84B28] transition-colors"
                        >
                          {proj.title}
                        </Link>
                      </h4>

                      <p className="mt-2 text-sm text-[#52524C] leading-relaxed">
                        {proj.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded bg-[#F7F6F2] border border-[#E2DFD6] text-[11px] font-mono text-[#52524C]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 py-4 border-t border-[#EFECE5] flex items-center justify-between gap-3">
                    <Link
                      href={`/work/${proj.id}`}
                      className="text-xs font-medium text-[#111110] hover:text-[#C84B28] inline-flex items-center gap-1 min-h-[36px] transition-colors"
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
                          className="p-2 text-[#73726B] hover:text-[#111110] transition-colors min-h-[36px] inline-flex items-center"
                          aria-label={`${proj.title} GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-xs font-medium transition-colors min-h-[36px]"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default WorkShowcase;
