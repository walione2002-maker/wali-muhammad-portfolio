'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Github, Sparkles } from 'lucide-react';
import { type ProjectData } from '@/types';
import { SpotlightCard } from '@/components/dom/SpotlightCard';

interface ProjectCardProps {
  project: ProjectData;
  reversed?: boolean;
}

export function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const num = String(project.index + 1).padStart(2, '0');

  return (
    <SpotlightCard
      as="article"
      id={`project-${project.id}`}
      ariaLabelledBy={`project-title-${project.id}`}
      className="group p-5 sm:p-7 lg:p-9"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-11 items-center">
        {/* Visual Preview Frame (Smoked-titanium studio browser frame) */}
        <div className={`w-full lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="rounded-xl overflow-hidden bg-[#09090C] border border-white/10 p-1.5 sm:p-2 shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            {/* Minimal Smoked-Glass URL Header */}
            <div className="px-3 py-2 mb-1.5 rounded-lg bg-[#121217] border border-white/[0.06] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
                <span className="text-[11px] font-mono text-[#A7A49D] truncate">
                  {project.displayUrl}
                </span>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-[#A7A49D] hover:text-[#FF814E] inline-flex items-center gap-1 shrink-0 transition-colors"
                aria-label={`Open ${project.title} in a new tab`}
              >
                <span>Open</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Unified Studio Screen Viewport */}
            <Link
              href={`/work/${project.id}`}
              className="block relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0D0D11] ring-1 ring-inset ring-white/10"
              aria-label={`Read case study for ${project.title}`}
            >
              <Image
                src={project.image}
                alt={`Preview of ${project.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                unoptimized
              />
              {/* Subtle vignette + specular sheen harmonizes bright/dark sites inside obsidian */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090B]/25 via-transparent to-white/[0.03]"
              />
            </Link>
          </div>
        </div>

        {/* Scannable Case Details Column */}
        <div className={`w-full lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#8E8A82] mb-2.5">
            <span className="font-bold text-[#FF6B35]">{num}</span>
            <span>/</span>
            <span className="text-[#D2CFC4] font-medium">{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h3
            id={`project-title-${project.id}`}
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F2EB] leading-tight"
          >
            <Link
              href={`/work/${project.id}`}
              className="hover:text-[#FF814E] transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1 text-xs sm:text-sm font-mono text-[#8E8A82]">{project.role}</p>

          <p className="mt-4 text-sm sm:text-base text-[#A7A49D] leading-relaxed">
            {project.description}
          </p>

          {/* Highlight Impact Pill */}
          <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-[#FF6B35]/10 border border-[#FF6B35]/25 text-xs font-mono text-[#FFB347] flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#FF6B35] shrink-0" />
            <span>{project.impactMetric}</span>
          </div>

          {/* Stack Badges (compact, max 4) */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-[#D2CFC4]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#F5F2EB] text-[#09090B] hover:bg-[#FF6B35] hover:text-[#09090B] text-xs sm:text-sm font-semibold transition-all"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href={`/work/${project.id}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-[#F5F2EB] text-xs sm:text-sm font-medium transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#A7A49D]" />
              <span>Case Study</span>
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs font-mono text-[#A7A49D] hover:text-[#F5F2EB] transition-colors"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <Github className="w-4 h-4" />
                <span>Source</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}

export default ProjectCard;
