'use client';

import Link from 'next/link';
import { SAMPLE_PRODUCT_RESUME } from '../../data/templates';
import { ScaledResumeThumbnail } from '../resume/ScaledResumeThumbnail';
import { ThemeToggle } from '../ui/ThemeToggle';

export function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 grid grid-cols-1 lg:grid-cols-2">
      <div className="bg-white dark:bg-[#0F172A] flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8 border-r border-[#E2E8F0] dark:border-slate-800">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-[20px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100 inline-block"
          >
            Draftwell
          </Link>
          <ThemeToggle />
        </div>

        <div className="w-full max-w-[400px] mx-auto py-10">
          <h1 className="font-display text-[26px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
            {title}
          </h1>
          <p className="mt-2 text-[14.5px] text-[#64748B] dark:text-slate-400">{subtitle}</p>
          <div className="mt-7">{children}</div>
        </div>

        <p className="text-[12.5px] text-[#64748B] dark:text-slate-400">
          © {new Date().getFullYear()} Draftwell · Clean A4 Resume Workspace
        </p>
      </div>

      <div className="hidden lg:flex flex-col justify-center items-center bg-[#F8FAFC] dark:bg-[#0B1120] p-12">
        <div className="w-full max-w-[460px]">
          <div className="mb-5">
            <p className="text-[12.5px] font-medium text-[#2563EB] dark:text-blue-400">
              Structured Editor · Live A4 Output
            </p>
            <p className="mt-1 text-[15px] text-[#334155] dark:text-slate-300 leading-[1.6]">
              Maintain tailored versions for every application, reorder career milestones in seconds,
              and export crisp PDFs with consistent margins.
            </p>
          </div>

          <div className="bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E2E8F0] dark:border-slate-800 text-[12px] text-[#64748B] dark:text-slate-400">
              <span className="font-medium text-[#0F172A] dark:text-slate-100">
                Senior Product Manager — 2026
              </span>
              <span>Executive Slate · Saved</span>
            </div>
            <div className="border border-[#E2E8F0] dark:border-slate-700 rounded-lg overflow-hidden bg-white">
              <ScaledResumeThumbnail
                data={SAMPLE_PRODUCT_RESUME}
                templateId="executive-slate"
                accentColor="#2563EB"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
