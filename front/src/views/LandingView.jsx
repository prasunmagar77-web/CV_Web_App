'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Box, Check, FileText, Layers, Printer, SlidersHorizontal } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { TopNav } from '../components/layout/TopNav';
import { ScaledResumeThumbnail } from '../components/resume/ScaledResumeThumbnail';
import { TemplatePreviewModal } from '../components/templates/TemplatePreviewModal';
import { ResumeStage3D } from '../components/three/ResumeStage3D';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { TEMPLATES } from '../data/templates';
import { resumeService } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

const HERO_SWITCH_IDS = ['executive-slate', 'modern-sidebar', 'ats-precision'];

const ILLUSTRATIVE_STORIES = [
  {
    name: 'Elena Sato',
    role: 'Staff Product Designer',
    company: 'San Francisco · Switched from dense multi-page docs',
    avatar: '/images/avatar_testimonial_elena_1796355316254.jpg',
    initials: 'ES',
    quote:
      'Moving my portfolio resume into Swiss Minimal cut my formatting time from an entire weekend to twenty minutes. Every line aligned cleanly to A4 margins before my interviews.',
  },
  {
    name: 'Marcus Bell',
    role: 'Senior Backend Engineer',
    company: 'New York · Applied to 14 enterprise engineering roles',
    avatar: '/images/avatar_testimonial_marcus_1796355317532.jpg',
    initials: 'MB',
    quote:
      'Applicant tracking portals used to mangle my two-column Word file. Switching to ATS Precision kept my experience cleanly parsable and yielded five recruiter screens in two weeks.',
  },
  {
    name: 'Priya Nair',
    role: 'Director of Operations',
    company: 'Chicago · Maintains 3 tailored role variants',
    avatar: '/images/avatar_testimonial_priya_1796355316594.jpg',
    initials: 'PN',
    quote:
      'Having separate versions for COO, VP Ops, and advisory roles in one dashboard keeps every metric and date consistent without hunting through desktop folders.',
  },
];

export default function LandingView() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const router = useRouter();
  const pageRef = useRef(null);

  const [heroTemplateId, setHeroTemplateId] = useState('executive-slate');
  const [heroViewMode, setHeroViewMode] = useState('3d');
  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [creatingTemplateId, setCreatingTemplateId] = useState(null);
  const [failedAvatars, setFailedAvatars] = useState({});

  const activeHeroTemplate = TEMPLATES.find((t) => t.id === heroTemplateId) || TEMPLATES[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !pageRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray('.gsap-reveal-section').forEach((sectionEl) => {
        const cards = sectionEl.querySelectorAll('.gsap-reveal-item');
        if (!cards.length) return;
        gsap.from(cards, {
          y: 22,
          opacity: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleUseTemplate = async (template) => {
    if (!user) {
      router.push(`/register?template=${template.id}`);
      return;
    }
    setCreatingTemplateId(template.id);
    try {
      const created = await resumeService.create({
        title: `${template.name} Draft`,
        templateId: template.id,
        accentColor: template.defaultAccent,
      });
      setPreviewTemplate(null);
      router.push(`/editor/${created.id}`);
    } finally {
      setCreatingTemplateId(null);
    }
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100 flex flex-col"
    >
      <TopNav />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-12 items-center">
            <div className="max-w-[540px]">
              <p className="gsap-hero-stagger text-[13px] font-medium text-[#2563EB] dark:text-blue-400 mb-3">
                Precision CV & Resume Workspace
              </p>
              <h1 className="gsap-hero-stagger font-display text-[36px] sm:text-[46px] lg:text-[52px] font-semibold tracking-tight leading-[1.1] text-[#0F172A] dark:text-slate-50 text-balance">
                Build a Resume That Gets You Noticed.
              </h1>
              <p className="gsap-hero-stagger mt-5 text-[16px] sm:text-[17px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                Write structured career history in a calm, distraction-free editor and export crisp,
                ATS-readable A4 PDFs. Switch layouts anytime without reformatting a single margin.
              </p>

              <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={user ? '/dashboard' : '/register'}
                  className="inline-flex items-center gap-2 px-5 py-3 text-[14.5px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                >
                  Create My Resume
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/templates"
                  className="inline-flex items-center px-5 py-3 text-[14.5px] font-medium text-[#0F172A] dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-[#F8FAFC] dark:hover:bg-slate-700 border border-[#E2E8F0] dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Templates
                </Link>
              </div>

              <div className="gsap-hero-stagger mt-8 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#64748B] dark:text-slate-400">
                <span>Real-time A4 preview</span>
                <span aria-hidden="true">·</span>
                <span>ATS-compliant HTML structure</span>
                <span aria-hidden="true">·</span>
                <span>Instant PDF export</span>
              </div>
            </div>

            {/* Right: Interactive 3D Three.js A4 Stage + 2D Live A4 Sheet Switcher */}
            <div className="gsap-hero-stagger bg-[#F8FAFC] dark:bg-[#0B1120] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                <div
                  role="tablist"
                  aria-label="Preview view mode"
                  className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroViewMode === '3d'}
                    onClick={() => setHeroViewMode('3d')}
                    className={`relative px-2.5 py-1 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                      heroViewMode === '3d'
                        ? 'text-white dark:text-slate-900'
                        : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100'
                    }`}
                  >
                    {heroViewMode === '3d' && (
                      <motion.span
                        layoutId="heroViewModePill"
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute inset-0 bg-[#2563EB] dark:bg-slate-100 rounded-md"
                      />
                    )}
                    <Box className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">3D Folio</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={heroViewMode === '2d'}
                    onClick={() => setHeroViewMode('2d')}
                    className={`relative px-2.5 py-1 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap inline-flex items-center gap-1.5 ${
                      heroViewMode === '2d'
                        ? 'text-white dark:text-slate-900'
                        : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100'
                    }`}
                  >
                    {heroViewMode === '2d' && (
                      <motion.span
                        layoutId="heroViewModePill"
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute inset-0 bg-[#2563EB] dark:bg-slate-100 rounded-md"
                      />
                    )}
                    <FileText className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">2D A4 Sheet</span>
                  </button>
                </div>

                <div
                  role="tablist"
                  aria-label="Preview template switcher"
                  className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-[#E2E8F0] dark:border-slate-700 rounded-lg"
                >
                  {HERO_SWITCH_IDS.map((tid) => {
                    const tpl = TEMPLATES.find((t) => t.id === tid);
                    const active = heroTemplateId === tid;
                    return (
                      <button
                        key={tid}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHeroTemplateId(tid)}
                        className={`relative px-2.5 py-1 text-[12px] font-medium rounded-md transition-colors whitespace-nowrap ${
                          active
                            ? 'text-white dark:text-slate-900'
                            : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-slate-100'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="heroTemplatePill"
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="absolute inset-0 bg-[#0F172A] dark:bg-slate-100 rounded-md"
                          />
                        )}
                        <span className="relative z-10">{tpl.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {heroViewMode === '3d' ? (
                  <motion.div
                    key="stage-3d"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <ResumeStage3D template={activeHeroTemplate} theme={theme} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="stage-2d"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="border border-[#E2E8F0] dark:border-slate-700 rounded-lg overflow-hidden bg-white"
                  >
                    <ScaledResumeThumbnail
                      data={activeHeroTemplate.sampleData}
                      templateId={activeHeroTemplate.id}
                      accentColor={activeHeroTemplate.defaultAccent}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Resume Template Showcase */}
        <section
          id="templates"
          className="gsap-reveal-section max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                Templates Built for Real Hiring Pipelines
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B] dark:text-slate-400 max-w-[600px]">
                Every layout is typeset for strict A4 proportions, clean hierarchy, and effortless
                scanning by recruiters and applicant tracking software.
              </p>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2563EB] dark:text-blue-400 hover:text-[#1D4ED8] dark:hover:text-blue-300 whitespace-nowrap shrink-0"
            >
              Browse all templates
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES.map((tpl) => (
              <motion.article
                key={tpl.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="gsap-reveal-item group bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-4 flex flex-col hover:border-[#CBD5E1] dark:hover:border-slate-700 transition-colors"
              >
                <div className="border border-[#E2E8F0] dark:border-slate-700 rounded-lg overflow-hidden bg-[#F8FAFC]">
                  <ScaledResumeThumbnail
                    data={tpl.sampleData}
                    templateId={tpl.id}
                    accentColor={tpl.defaultAccent}
                  />
                </div>

                <div className="pt-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-[12px] text-[#64748B] dark:text-slate-400">
                      <span>{tpl.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tpl.style}</span>
                    </div>
                    <h3 className="font-display text-[16px] font-semibold text-[#0F172A] dark:text-slate-100 mt-1">
                      {tpl.name}
                    </h3>
                    <p className="text-[13.5px] text-[#64748B] dark:text-slate-400 mt-1 line-clamp-2">
                      {tpl.description}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tpl)}
                      className="flex-1 px-3 py-2 text-[13px] font-medium text-[#0F172A] dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-[#F8FAFC] dark:hover:bg-slate-700 border border-[#E2E8F0] dark:border-slate-700 rounded-lg transition-colors whitespace-nowrap"
                    >
                      Preview
                    </button>
                    <button
                      type="button"
                      disabled={creatingTemplateId === tpl.id}
                      onClick={() => handleUseTemplate(tpl)}
                      className="flex-1 px-3 py-2 text-[13px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors whitespace-nowrap"
                    >
                      {creatingTemplateId === tpl.id ? 'Starting...' : 'Use Template'}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="gsap-reveal-section border-y border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <div className="max-w-[540px] mb-12">
              <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                From Blank Draft to Final PDF in Three Steps
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B] dark:text-slate-400">
                Separate content from formatting so you can tailor resumes for specific roles in
                minutes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] dark:divide-slate-800 border border-[#E2E8F0] dark:border-slate-800 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1120]">
              <div className="gsap-reveal-item p-6 sm:p-8">
                <span className="font-mono text-[12px] font-medium text-[#2563EB] dark:text-blue-400 tabular-nums">
                  01
                </span>
                <h3 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100 mt-3">
                  Choose a template
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                  Pick a single-column ATS layout, two-column modern split, or academic serif CV.
                  You can switch templates at any moment without losing entered text.
                </p>
              </div>

              <div className="gsap-reveal-item p-6 sm:p-8">
                <span className="font-mono text-[12px] font-medium text-[#2563EB] dark:text-blue-400 tabular-nums">
                  02
                </span>
                <h3 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100 mt-3">
                  Add your information
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                  Fill in structured sections for experience, education, skills, and projects.
                  Reorder entries with keyboard-accessible controls as changes save automatically.
                </p>
              </div>

              <div className="gsap-reveal-item p-6 sm:p-8">
                <span className="font-mono text-[12px] font-medium text-[#2563EB] dark:text-blue-400 tabular-nums">
                  03
                </span>
                <h3 className="font-display text-[17px] font-semibold text-[#0F172A] dark:text-slate-100 mt-3">
                  Download your professional resume
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                  Inspect exact A4 proportions at 100% zoom and export a clean, vector-sharp PDF
                  ready for job boards and direct recruiter outreach.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section
          id="features"
          className="gsap-reveal-section max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20"
        >
          <div className="max-w-[560px] mb-12">
            <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
              Designed for Speed, Precision, and Readability
            </h2>
            <p className="mt-2 text-[15px] text-[#64748B] dark:text-slate-400">
              Every tool inside Draftwell eliminates manual spacing tweaks and brittle word-processor
              templates.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="gsap-reveal-item lg:col-span-2 bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 mb-4">
                  <FileText className="w-4 h-4" />
                </div>
                <h3 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
                  Live resume preview
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.6] text-[#64748B] dark:text-slate-400 max-w-[540px]">
                  Every keystroke updates the A4 document canvas immediately. Verify line wraps,
                  page length, and bullet rhythm side-by-side while editing.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E2E8F0] dark:border-slate-800 grid grid-cols-3 gap-4 text-[13px]">
                <div>
                  <p className="font-medium text-[#0F172A] dark:text-slate-100 tabular-nums">
                    210 × 297 mm
                  </p>
                  <p className="text-[#64748B] dark:text-slate-400 mt-0.5">Exact A4 aspect</p>
                </div>
                <div>
                  <p className="font-medium text-[#0F172A] dark:text-slate-100 tabular-nums">
                    50% – 125%
                  </p>
                  <p className="text-[#64748B] dark:text-slate-400 mt-0.5">Instant zoom steps</p>
                </div>
                <div>
                  <p className="font-medium text-[#0F172A] dark:text-slate-100 tabular-nums">
                    Undo / Redo
                  </p>
                  <p className="text-[#64748B] dark:text-slate-400 mt-0.5">Full edit history</p>
                </div>
              </div>
            </div>

            <div className="gsap-reveal-item bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 mb-4">
                <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400" />
              </div>
              <h3 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
                ATS-friendly templates
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                Clean semantic headings, predictable reading order, and selectable text layers ensure
                Greenhouse, Lever, and Workday parsers extract your experience accurately.
              </p>
            </div>

            <div className="gsap-reveal-item bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 mb-4">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <h3 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
                Easy editing
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                Structured forms cover all nine standard CV sections with field validation, entry
                reordering, and continuous background autosave.
              </p>
            </div>

            <div className="gsap-reveal-item bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 mb-4">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
                Multiple resume templates
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                Switch between Professional, Modern, Minimal, Creative, Academic, and ATS-friendly
                layouts with subtle accent color controls.
              </p>
            </div>

            <div className="gsap-reveal-item bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E2E8F0] dark:border-slate-700 text-[#0F172A] dark:text-slate-100 mb-4">
                <Printer className="w-4 h-4" />
              </div>
              <h3 className="font-display text-[18px] font-semibold text-[#0F172A] dark:text-slate-100">
                PDF export
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#64748B] dark:text-slate-400">
                Print-isolated A4 stylesheets strip away all app controls so every PDF downloads
                with razor-sharp typography and exact margins.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="gsap-reveal-section border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <div className="max-w-[540px] mb-10">
              <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                Straightforward Pricing
              </h2>
              <p className="mt-2 text-[15px] text-[#64748B] dark:text-slate-400">
                Start building for free with full A4 PDF export, or upgrade when managing active
                multi-role job searches.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[860px]">
              <div className="gsap-reveal-item border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 sm:p-8 bg-[#F8FAFC] dark:bg-[#0B1120] flex flex-col justify-between">
                <div>
                  <p className="text-[13px] font-medium text-[#64748B] dark:text-slate-400">
                    For individual job seekers
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-[32px] font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums">
                      $0
                    </span>
                    <span className="text-[13.5px] text-[#64748B] dark:text-slate-400">forever</span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-[14px] text-[#334155] dark:text-slate-300">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                      <span>Up to 3 active resumes in your dashboard</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                      <span>Access to all 6 A4 resume templates</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                      <span>Unlimited clean PDF exports without watermarks</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/register"
                  className="mt-8 block w-full text-center px-4 py-2.5 text-[14px] font-medium text-[#0F172A] dark:text-slate-100 bg-white dark:bg-slate-800 hover:bg-[#F1F5F9] dark:hover:bg-slate-700 border border-[#E2E8F0] dark:border-slate-700 rounded-lg transition-colors"
                >
                  Start Free Account
                </Link>
              </div>

              <div className="gsap-reveal-item border border-[#2563EB] dark:border-blue-500 rounded-xl p-6 sm:p-8 bg-white dark:bg-[#0F172A] flex flex-col justify-between">
                <div>
                  <p className="text-[13px] font-medium text-[#2563EB] dark:text-blue-400">
                    For active multi-role searches
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-[32px] font-semibold text-[#0F172A] dark:text-slate-100 tabular-nums">
                      $12
                    </span>
                    <span className="text-[13.5px] text-[#64748B] dark:text-slate-400">
                      per month
                    </span>
                  </div>
                  <ul className="mt-6 space-y-2.5 text-[14px] text-[#334155] dark:text-slate-300">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                      <span>Unlimited tailored resumes & instant duplication</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                      <span>Custom accent color controls across templates</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#16A34A] dark:text-emerald-400 shrink-0" />
                      <span>Priority support & automatic cloud sync</span>
                    </li>
                  </ul>
                </div>
                <Link
                  href="/register"
                  className="mt-8 block w-full text-center px-4 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                >
                  Get Started with Pro
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Illustrative Testimonials & About */}
        <section
          id="about"
          className="gsap-reveal-section border-t border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#0B1120]"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 lg:py-20">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-[12.5px] font-medium text-[#64748B] dark:text-slate-400 mb-1.5">
                  Illustrative Customer Stories
                </p>
                <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100">
                  Trusted by Candidates Who Value Clarity
                </h2>
              </div>
              <p className="text-[13.5px] text-[#64748B] dark:text-slate-400 max-w-[380px]">
                Sample testimonials illustrating how professionals use structured resume workflows
                across product, engineering, and operations roles.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ILLUSTRATIVE_STORIES.map((story) => (
                <figure
                  key={story.name}
                  className="gsap-reveal-item bg-white dark:bg-[#0F172A] border border-[#E2E8F0] dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6"
                >
                  <blockquote className="text-[14px] leading-[1.65] text-[#334155] dark:text-slate-300">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                  <figcaption className="flex items-center gap-3 pt-4 border-t border-[#E2E8F0] dark:border-slate-800">
                    {failedAvatars[story.name] ? (
                      <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 flex items-center justify-center text-[12px] font-semibold text-[#475569] dark:text-slate-300 shrink-0">
                        {story.initials}
                      </div>
                    ) : (
                      <img
                        src={story.avatar}
                        alt={story.name}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedAvatars((prev) => ({ ...prev, [story.name]: true }))
                        }
                        className="w-10 h-10 rounded-lg object-cover border border-[#E2E8F0] dark:border-slate-700 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#0F172A] dark:text-slate-100 truncate">
                        {story.name}
                      </p>
                      <p className="text-[12px] text-[#64748B] dark:text-slate-400 truncate">
                        {story.role}
                      </p>
                      <p className="text-[11.5px] text-[#64748B] dark:text-slate-500 truncate">
                        {story.company}
                      </p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-[#0F172A]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-8">
            <div className="col-span-2 sm:col-span-4 lg:col-span-2">
              <Link
                href="/"
                className="font-display text-[18px] font-semibold tracking-tight text-[#0F172A] dark:text-slate-100"
              >
                Draftwell
              </Link>
              <p className="mt-2.5 text-[13.5px] text-[#64748B] dark:text-slate-400 max-w-[300px] leading-[1.6]">
                Structured CV and resume authoring with live A4 preview and clean PDF export.
              </p>
            </div>

            <div>
              <h3 className="text-[12.5px] font-semibold text-[#0F172A] dark:text-slate-100 mb-3">
                Product
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#64748B] dark:text-slate-400">
                <li>
                  <Link
                    href="/templates"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Resume Templates
                  </Link>
                </li>
                <li>
                  <a
                    href="#features"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Live Editor
                  </a>
                </li>
                <li>
                  <a
                    href="#pricing"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <Link
                    href="/dashboard"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-semibold text-[#0F172A] dark:text-slate-100 mb-3">
                Support
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#64748B] dark:text-slate-400">
                <li>
                  <Link
                    href="/login"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Account Sign In
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Create Account
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:support@draftwell.app"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Help Center
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-semibold text-[#0F172A] dark:text-slate-100 mb-3">
                Legal & Social
              </h3>
              <ul className="space-y-2 text-[13.5px] text-[#64748B] dark:text-slate-400">
                <li>
                  <a
                    href="#about"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#0F172A] dark:hover:text-slate-100 transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E2E8F0] dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12.5px] text-[#64748B] dark:text-slate-400">
            <p>© {new Date().getFullYear()} Draftwell Inc. All rights reserved.</p>
            <p>A4 Document Engine · Standard ISO 216 Print Layout</p>
          </div>
        </div>
      </footer>

      <TemplatePreviewModal
        template={previewTemplate}
        isBusy={Boolean(previewTemplate && creatingTemplateId === previewTemplate.id)}
        onClose={() => setPreviewTemplate(null)}
        onUseTemplate={handleUseTemplate}
      />
    </div>
  );
}
