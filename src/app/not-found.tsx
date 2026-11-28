import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from '@/components/dom/Navbar';
import { SiteFooter } from '@/components/dom/SiteFooter';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#111110]">
      <Navbar />
      <main
        id="main-content"
        className="flex-1 max-w-[1320px] w-full mx-auto px-5 sm:px-8 lg:px-12 py-24 flex flex-col items-start justify-center"
      >
        <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C84B28] font-semibold mb-3">
          404 / Page Not Found
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#111110]">
          This route doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base text-[#52524C] max-w-lg leading-relaxed">
          The page you&apos;re looking for may have moved during the redesign. You can head back
          home or browse all live client projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111110] text-[#F7F6F2] hover:bg-[#C84B28] text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#D8D4CA] hover:border-[#111110] text-[#111110] text-sm font-medium transition-colors"
          >
            <span>Browse All Work</span>
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
