import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/dom/Navbar';
import { SiteFooter } from '@/components/dom/SiteFooter';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col text-[#F5F2EB]">
      <Navbar />
      <main
        id="main-content"
        className="flex-1 site-container py-24 flex flex-col items-start justify-center"
      >
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF6B35] font-semibold mb-3">
          404 / Page Not Found
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F5F2EB]">
          This route doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base text-[#A7A49D] max-w-lg leading-relaxed">
          The page you&apos;re looking for may have moved during the redesign. You can head back
          home or browse all live client projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#FF6B35] to-[#F59E0B] text-[#09090B] hover:brightness-110 text-sm font-bold transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.05] border border-white/15 hover:border-white/35 text-[#F5F2EB] text-sm font-medium transition-colors"
          >
            <span>Browse All Work</span>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
