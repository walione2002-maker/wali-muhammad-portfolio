import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, ShieldCheck, Sparkles } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { getProjectJsonLd, SITE_URL } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { SiteFooter } from '@/components/dom/SiteFooter';
import { SpotlightCard } from '@/components/dom/SpotlightCard';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.id }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = PROJECTS.find((p) => p.id === params.slug);
  if (!project) return {};

  const title = `${project.title} — Case Study`;
  const description = `${project.tagline}. ${project.description}`;
  const url = `${SITE_URL}/work/${project.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: `${project.title} | Case Study by Wali Muhammad`,
      description,
      images: [
        {
          url: project.image || '/og-image.png',
          width: 1440,
          height: 900,
          alt: `${project.title} preview`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [project.image || '/og-image.png'],
    },
  };
}

export default function ProjectCaseStudyPage({ params }: Props) {
  const projectIndex = PROJECTS.findIndex((p) => p.id === params.slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : PROJECTS[0];
  const jsonLd = getProjectJsonLd(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen flex flex-col text-[#F5F2EB]">
        <Navbar />

        <main id="main-content" className="flex-1 site-container py-10 sm:py-16">
          {/* Breadcrumbs & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-mono text-[#8E8A82] flex flex-wrap items-center gap-2"
            >
              <Link href="/" className="hover:text-[#F5F2EB] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/work" className="hover:text-[#F5F2EB] transition-colors">
                Work
              </Link>
              <span>/</span>
              <span className="text-[#FF6B35] font-medium truncate">{project.title}</span>
            </nav>

            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A7A49D] hover:text-[#F5F2EB] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </Link>
          </div>

          {/* Case Header */}
          <header className="pb-8 border-b border-white/[0.08]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#8E8A82] mb-3">
              <span className="text-[#FF814E] font-semibold">{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
              <span>·</span>
              <span className="text-[#D2CFC4]">{project.role}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F5F2EB]">
              {project.title}
            </h1>

            <p className="mt-4 text-lg sm:text-xl text-[#A7A49D] leading-relaxed max-w-3xl">
              {project.tagline}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm font-bold transition-all shadow-[0_0_24px_rgba(255,107,53,0.3)]"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-white/[0.05] border border-white/15 hover:border-white/35 text-[#F5F2EB] text-sm font-medium transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </header>

          {/* Unified Smoked-Titanium Studio Frame */}
          <div className="my-10 rounded-2xl overflow-hidden bg-[#09090C] border border-white/10 p-2 sm:p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="px-4 py-2.5 mb-2 rounded-xl bg-[#121217] border border-white/[0.06] flex items-center justify-between text-xs font-mono text-[#A7A49D]">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span>{project.displayUrl}</span>
              </span>
              <span className="text-[#34D399] inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Live Deployment</span>
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0D0D11] ring-1 ring-inset ring-white/10">
              <Image
                src={project.image}
                alt={`${project.title} production interface`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover object-top"
                unoptimized
              />
            </div>
          </div>

          {/* Key Outcome Callout */}
          <SpotlightCard className="mb-10 p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#FF814E] mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Delivered Capabilities</span>
                </div>
                <div className="text-base sm:text-lg font-bold text-[#F5F2EB]">
                  {project.impactMetric}
                </div>
              </div>
              <span className="text-xs font-mono text-[#34D399] bg-[#10B981]/10 border border-[#10B981]/30 px-3 py-1.5 rounded-full self-start sm:self-auto shrink-0">
                Verified Production URL
              </span>
            </div>
          </SpotlightCard>

          {/* Structured Editorial Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SpotlightCard as="section" className="p-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#FF6B35] font-semibold mb-2">
                01 / Context
              </div>
              <h2 className="text-xl font-bold text-[#F5F2EB] mb-2.5">Project Background</h2>
              <p className="text-sm sm:text-base text-[#A7A49D] leading-relaxed">
                {project.context}
              </p>
            </SpotlightCard>

            <SpotlightCard as="section" className="p-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#F59E0B] font-semibold mb-2">
                02 / Challenge
              </div>
              <h2 className="text-xl font-bold text-[#F5F2EB] mb-2.5">Engineering Constraints</h2>
              <p className="text-sm sm:text-base text-[#A7A49D] leading-relaxed">
                {project.challenge}
              </p>
            </SpotlightCard>

            <SpotlightCard as="section" className="p-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#34D399] font-semibold mb-2">
                03 / Solution
              </div>
              <h2 className="text-xl font-bold text-[#F5F2EB] mb-2.5">Implementation</h2>
              <p className="text-sm sm:text-base text-[#A7A49D] leading-relaxed">
                {project.solution}
              </p>
            </SpotlightCard>

            <SpotlightCard as="section" className="p-6">
              <div className="text-xs font-mono uppercase tracking-wider text-[#F5F2EB] font-semibold mb-2">
                04 / Architectural Choice
              </div>
              <h2 className="text-xl font-bold text-[#F5F2EB] mb-2.5">Technical Decision</h2>
              <p className="text-sm sm:text-base text-[#A7A49D] leading-relaxed">
                {project.decision}
              </p>
            </SpotlightCard>
          </div>

          {/* Tech Stack */}
          <SpotlightCard as="section" className="mt-8 p-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#8E8A82] font-semibold mb-3">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-[#F5F2EB]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </SpotlightCard>

          {/* Prev / Next Navigation */}
          <div className="mt-12 pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/work/${prevProject.id}`}
              className="p-5 rounded-2xl studio-glass hover:border-[#FF6B35]/50 transition-colors group"
            >
              <span className="text-xs font-mono text-[#8E8A82] block mb-1">
                ← Previous Case Study
              </span>
              <span className="text-base sm:text-lg font-bold text-[#F5F2EB] group-hover:text-[#FF814E] transition-colors block truncate">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/work/${nextProject.id}`}
              className="p-5 rounded-2xl studio-glass hover:border-[#FF6B35]/50 transition-colors sm:text-right group"
            >
              <span className="text-xs font-mono text-[#8E8A82] block mb-1">
                Next Case Study →
              </span>
              <span className="text-base sm:text-lg font-bold text-[#F5F2EB] group-hover:text-[#FF814E] transition-colors block truncate">
                {nextProject.title}
              </span>
            </Link>
          </div>

          {/* Consultation CTA */}
          <div className="mt-12 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-[#1A1412] via-[#131318] to-[#111514] border border-[#FF6B35]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F2EB]">
                Building something similar?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#A7A49D] max-w-xl">
                Share your requirements and I&apos;ll send over a clear scope and timeline within
                24 hours.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] hover:brightness-110 text-[#09090B] text-sm font-bold shrink-0 transition-all shadow-[0_0_24px_rgba(255,107,53,0.3)]"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
