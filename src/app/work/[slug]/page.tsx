import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, ShieldCheck } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { getProjectJsonLd, SITE_URL } from '@/lib/seo';
import { Navbar } from '@/components/dom/Navbar';
import { SiteFooter } from '@/components/dom/SiteFooter';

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

      <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111110]">
        <Navbar />

        <main
          id="main-content"
          className="flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-16"
        >
          {/* Breadcrumbs & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-mono text-[#73726B] flex flex-wrap items-center gap-2"
            >
              <Link href="/" className="hover:text-[#111110] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/work" className="hover:text-[#111110] transition-colors">
                Work
              </Link>
              <span>/</span>
              <span className="text-[#C84B28] font-medium truncate">{project.title}</span>
            </nav>

            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#52524C] hover:text-[#111110] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </Link>
          </div>

          {/* Case Header */}
          <header className="pb-8 border-b border-[#E2DFD6]">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#73726B] mb-3">
              <span className="text-[#C84B28] font-semibold">{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
              <span>·</span>
              <span>{project.role}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.06] text-[#111110]">
              {project.title}
            </h1>

            <p className="mt-4 text-lg sm:text-xl text-[#52524C] leading-relaxed max-w-3xl">
              {project.tagline}
            </p>

            {/* Primary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-sm font-medium transition-colors"
              >
                <span>Visit Live Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-full bg-white border border-[#D8D4CA] hover:border-[#111110] text-[#111110] text-sm font-medium transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </header>

          {/* Clean Full-Color Preview Frame */}
          <div className="my-10 rounded-2xl overflow-hidden border border-[#E2DFD6] bg-white shadow-[0_12px_36px_rgba(17,17,16,0.06)]">
            <div className="px-4 py-2.5 border-b border-[#E2DFD6] bg-[#F7F6F2] flex items-center justify-between text-xs font-mono text-[#52524C]">
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#15803D]" />
                <span>{project.displayUrl}</span>
              </span>
              <span className="text-[#15803D] inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Live Deployment</span>
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#EFECE5]">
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
          <div className="mb-12 p-5 sm:p-6 rounded-2xl bg-white border border-[#E2DFD6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#73726B] mb-1">
                Delivered Capabilities
              </div>
              <div className="text-base sm:text-lg font-bold text-[#111110]">
                {project.impactMetric}
              </div>
            </div>
            <span className="text-xs font-mono text-[#15803D] bg-[#F0FDF4] border border-[#BBF7D0] px-3 py-1.5 rounded-full self-start sm:self-auto shrink-0">
              Verified Production URL
            </span>
          </div>

          {/* Structured Editorial Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="p-6 rounded-2xl bg-white border border-[#E2DFD6]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C84B28] font-semibold mb-2">
                01 / Context
              </div>
              <h2 className="text-xl font-bold text-[#111110] mb-2.5">Project Background</h2>
              <p className="text-sm sm:text-base text-[#52524C] leading-relaxed">
                {project.context}
              </p>
            </section>

            <section className="p-6 rounded-2xl bg-white border border-[#E2DFD6]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#C84B28] font-semibold mb-2">
                02 / Challenge
              </div>
              <h2 className="text-xl font-bold text-[#111110] mb-2.5">Engineering Constraints</h2>
              <p className="text-sm sm:text-base text-[#52524C] leading-relaxed">
                {project.challenge}
              </p>
            </section>

            <section className="p-6 rounded-2xl bg-white border border-[#E2DFD6]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#15803D] font-semibold mb-2">
                03 / Solution
              </div>
              <h2 className="text-xl font-bold text-[#111110] mb-2.5">Implementation</h2>
              <p className="text-sm sm:text-base text-[#52524C] leading-relaxed">
                {project.solution}
              </p>
            </section>

            <section className="p-6 rounded-2xl bg-white border border-[#E2DFD6]">
              <div className="text-xs font-mono uppercase tracking-wider text-[#111110] font-semibold mb-2">
                04 / Architectural Choice
              </div>
              <h2 className="text-xl font-bold text-[#111110] mb-2.5">Technical Decision</h2>
              <p className="text-sm sm:text-base text-[#52524C] leading-relaxed">
                {project.decision}
              </p>
            </section>
          </div>

          {/* Tech Stack */}
          <section className="mt-10 p-6 rounded-2xl bg-white border border-[#E2DFD6]">
            <div className="text-xs font-mono uppercase tracking-wider text-[#73726B] font-semibold mb-3">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#E2DFD6] text-xs font-mono text-[#111110]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Prev / Next Navigation */}
          <div className="mt-12 pt-8 border-t border-[#E2DFD6] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link
              href={`/work/${prevProject.id}`}
              className="p-5 rounded-2xl bg-white border border-[#E2DFD6] hover:border-[#111110] transition-colors group"
            >
              <span className="text-xs font-mono text-[#73726B] block mb-1">
                ← Previous Case Study
              </span>
              <span className="text-base sm:text-lg font-bold text-[#111110] group-hover:text-[#C84B28] transition-colors block truncate">
                {prevProject.title}
              </span>
            </Link>

            <Link
              href={`/work/${nextProject.id}`}
              className="p-5 rounded-2xl bg-white border border-[#E2DFD6] hover:border-[#111110] transition-colors sm:text-right group"
            >
              <span className="text-xs font-mono text-[#73726B] block mb-1">
                Next Case Study →
              </span>
              <span className="text-base sm:text-lg font-bold text-[#111110] group-hover:text-[#C84B28] transition-colors block truncate">
                {nextProject.title}
              </span>
            </Link>
          </div>

          {/* Consultation CTA */}
          <div className="mt-12 p-8 sm:p-10 rounded-2xl bg-[#111110] text-[#F7F6F2] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Building something similar?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#B8B5AC] max-w-xl">
                Share your requirements and I&apos;ll send over a clear scope and timeline within
                24 hours.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-[#C84B28] hover:bg-[#AE3D1D] text-white text-sm font-semibold shrink-0 transition-colors"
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
