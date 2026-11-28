'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { type ProjectData } from '@/types';

interface ProjectCardProps {
  project: ProjectData;
  reversed?: boolean;
}

export function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const num = String(project.index + 1).padStart(2, '0');

  return (
    <article
      id={`project-${project.id}`}
      aria-labelledby={`project-title-${project.id}`}
      className="group bg-white border border-[#E2DFD6] hover:border-[#C5C0B4] rounded-2xl p-5 sm:p-8 lg:p-10 transition-all shadow-[0_4px_20px_rgba(17,17,16,0.03)] hover:shadow-[0_16px_40px_rgba(17,17,16,0.07)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        {/* Visual Preview Frame (Zero macOS dots — crisp domain strip) */}
        <div className={`w-full lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="rounded-xl overflow-hidden border border-[#E2DFD6] bg-[#F7F6F2] shadow-sm">
            {/* Minimal URL Bar */}
            <div className="px-3.5 py-2 border-b border-[#E2DFD6] bg-[#F7F6F2] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#15803D] shrink-0" />
                <span className="text-[11px] font-mono text-[#52524C] truncate">
                  {project.displayUrl}
                </span>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-[#73726B] hover:text-[#C84B28] inline-flex items-center gap-1 shrink-0 transition-colors"
                aria-label={`Open ${project.title} in a new tab`}
              >
                <span>Open</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Full-Color Screenshot */}
            <Link
              href={`/work/${project.id}`}
              className="block relative aspect-[16/10] w-full overflow-hidden bg-[#EFECE5]"
              aria-label={`Read case study for ${project.title}`}
            >
              <Image
                src={project.image}
                alt={`Preview of ${project.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                unoptimized
              />
            </Link>
          </div>
        </div>

        {/* Case Details Column */}
        <div className={`w-full lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#73726B] mb-2.5">
            <span className="font-bold text-[#C84B28]">{num}</span>
            <span>/</span>
            <span className="text-[#52524C] font-medium">{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h3
            id={`project-title-${project.id}`}
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111110] leading-tight"
          >
            <Link
              href={`/work/${project.id}`}
              className="hover:text-[#C84B28] transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1.5 text-sm font-medium text-[#52524C]">{project.role}</p>

          <p className="mt-4 text-sm sm:text-base text-[#52524C] leading-relaxed">
            {project.description}
          </p>

          {/* Highlight Metric */}
          <div className="mt-4 px-3.5 py-2.5 rounded-xl bg-[#F7F6F2] border border-[#E2DFD6] text-xs font-mono text-[#111110]">
            {project.impactMetric}
          </div>

          {/* Key Engineering Note */}
          <div className="mt-4 pl-3.5 border-l-2 border-[#C84B28] space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#C84B28] font-semibold">
              Engineering Highlight
            </div>
            <p className="text-xs sm:text-sm text-[#52524C] leading-relaxed">
              {project.decision || project.solution}
            </p>
          </div>

          {/* Stack Badges */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-[#F7F6F2] border border-[#E2DFD6] text-[11px] font-mono text-[#52524C]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Buttons (44px+ touch targets) */}
          <div className="mt-6 pt-5 border-t border-[#EFECE5] flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Visit Live Site</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <Link
              href={`/work/${project.id}`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full bg-[#F7F6F2] hover:bg-[#EFECE5] border border-[#D8D4CA] text-[#111110] text-xs sm:text-sm font-medium transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#52524C]" />
              <span>Case Study</span>
            </Link>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] text-xs font-mono text-[#52524C] hover:text-[#111110] transition-colors"
                aria-label={`View ${project.title} source code on GitHub`}
              >
                <Github className="w-4 h-4" />
                <span>Source</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
