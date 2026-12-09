'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ThemeToggle } from '../ui/ThemeToggle';

export function TopNav() {
  const { user } = useAuth();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLanding = pathname === '/';

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xs border-b border-[#E2E8F0] dark:border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <Link
          href="/"
          className="font-display text-[19px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
        >
          Draftwell
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#64748B] dark:text-slate-400"
        >
          {isLanding ? (
            <a
              href="#features"
              className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
          ) : (
            <Link
              href="/#features"
              className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </Link>
          )}

          <Link
            href="/templates"
            className={`transition-colors whitespace-nowrap shrink-0 ${
              pathname === '/templates'
                ? 'text-[#0F172A] dark:text-slate-100'
                : 'hover:text-[#0F172A] dark:hover:text-slate-100'
            }`}
          >
            Resume Templates
          </Link>

          {isLanding ? (
            <a
              href="#pricing"
              className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
          ) : (
            <Link
              href="/#pricing"
              className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </Link>
          )}

          {isLanding ? (
            <a
              href="#about"
              className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
          ) : (
            <Link
              href="/#about"
              className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <ThemeToggle />
          {user ? (
            <Link
              href="/dashboard"
              className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Open Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3.5 py-2 text-[13.5px] font-medium text-[#0F172A] dark:text-slate-200 hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-[13.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 hover:bg-[#F8FAFC] dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A] px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2 text-[15px] font-medium text-[#334155] dark:text-slate-300">
            <Link href="/#features" onClick={() => setMobileOpen(false)} className="py-2">
              Features
            </Link>
            <Link href="/templates" onClick={() => setMobileOpen(false)} className="py-2">
              Resume Templates
            </Link>
            <Link href="/#pricing" onClick={() => setMobileOpen(false)} className="py-2">
              Pricing
            </Link>
            <Link href="/#about" onClick={() => setMobileOpen(false)} className="py-2">
              About
            </Link>
          </div>
          <div className="pt-3 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-col gap-2">
            {user ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="w-full text-center px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] rounded-lg"
              >
                Open Dashboard
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 text-[14px] font-medium text-[#0F172A] dark:text-slate-100 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] rounded-lg"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
